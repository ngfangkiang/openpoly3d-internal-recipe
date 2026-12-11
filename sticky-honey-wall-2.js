// Asset: sticky_honey_wall | Pack: platformer | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular sticky honey wall with sculpted honeycomb clusters, dripping amber tendrils, and night nectar glow.
// Rig: static_diorama | Pivot: bottom-center | AlignMode: locked (exact 2.000m snap width)

export const meta = {
    id: 'sticky_honey_wall',
    name: 'Sticky Honey Wall',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sticky_wall_climb', 'tiling_wall'],
    sceneTags: ['platformer', 'honey', 'wall', 'sticky', 'beehive', 'modular', 'obstacle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wildflower_gold', options: ['wildflower_gold', 'royal_clover', 'dark_buckwheat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.2 },
        dripDensity: { type: 'number', group: 'structure', default: 6, min: 3, max: 9, step: 1 },
        hasBeehiveCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Wildflower Honey Wall',
            values: { colorway: 'wildflower_gold', accentColor: '', wallHeight: 3.0, dripDensity: 6, hasBeehiveCrest: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Comb Wall',
            values: { colorway: 'wildflower_gold', accentColor: '', wallHeight: 2.4, dripDensity: 3, hasBeehiveCrest: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Royal Clover Hive',
            values: { colorway: 'royal_clover', accentColor: '', wallHeight: 3.6, dripDensity: 9, hasBeehiveCrest: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Nectar Night',
            values: { colorway: 'wildflower_gold', accentColor: '#FFB300', wallHeight: 3.0, dripDensity: 7, hasBeehiveCrest: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Buckwheat Amber Slab',
            values: { colorway: 'dark_buckwheat', accentColor: '#FF8F00', wallHeight: 3.2, dripDensity: 5, hasBeehiveCrest: false, nightMode: false }
        }
    },
    relatedAssets: ['bouncy_mushroom_pad', 'honeycomb_bridge_segment', 'wasp_nest_hazard_post', 'sticky_slime_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wildflower_gold', 'royal_clover', 'dark_buckwheat'], 'wildflower_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.6, 3.0);
    const dripDensity = clampInt(options.dripDensity, 3, 9, 6);
    const hasBeehiveCrest = options.hasBeehiveCrest !== undefined ? Boolean(options.hasBeehiveCrest) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, dripDensity, hasBeehiveCrest, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        wildflower_gold: {
            wood: '#946236', trim: '#5E3B1E', wax: '#D89A2B',
            honey: '#F5A614', bubble: '#FFE082', iron: '#3B424B', nectar: '#FFB300'
        },
        royal_clover: {
            wood: '#A67542', trim: '#6B4624', wax: '#E6B94C',
            honey: '#FFC125', bubble: '#FFF2B2', iron: '#4A4E58', nectar: '#FFD54F'
        },
        dark_buckwheat: {
            wood: '#6D4527', trim: '#422816', wax: '#A86722',
            honey: '#C96B0E', bubble: '#F0A848', iron: '#2F353D', nectar: '#FF8F00'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.wildflower_gold;
    const nectarHex = resolveHex(accentColor, pal.nectar);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.38,
        corniceH: 0.22,
        dadoD: 0.35,
        corniceD: 0.36,
        stileW: 0.14,
        stileD: 0.334,
        stileX: 0.86,
        rHex: 0.135,
        dripCount: dripDensity,
        hasCrest: hasBeehiveCrest
    });

    const matWood = makeMat('mat_honey_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_honey_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.72, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood'
    });
    const matWax = makeMat('mat_honey_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.56, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'cork'
    });
    const matHoney = makeMat('mat_honey_glaze', 'primary_surface', {
        color: pal.honey, roughness: 0.12, metalness: 0.08,
        clearcoat: 0.88, clearcoatRoughness: 0.08, surfaceFinish: 'glossy'
    });
    const matBubble = makeMat('mat_honey_bubble', 'glass_clear', {
        color: pal.bubble, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matIron = makeMat('mat_honey_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
    });
    const matNectar = makeMat('mat_honey_nectar', 'emissive_core', {
        color: nectarHex, roughness: 0.14, metalness: 0.05,
        emissive: nectarHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: nectarHex, dayEmissiveIntensity: 0.20,
        nightEmissive: nectarHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_honey_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2412';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F5A614';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFC125';
        const cx = w * 0.22;
        const cy = h * 0.50;
        const rIcon = h * 0.26;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rIcon;
            const py = cy + Math.sin(a) * rIcon;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('STICKY!', w * 0.40, h * 0.52, w * 0.52);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wildflower_gold;
        const nHex = rHex(applied.accentColor, p.nectar);
        if (matByName.mat_honey_wood) matByName.mat_honey_wood.color.set(p.wood);
        if (matByName.mat_honey_trim) matByName.mat_honey_trim.color.set(p.trim);
        if (matByName.mat_honey_wax) matByName.mat_honey_wax.color.set(p.wax);
        if (matByName.mat_honey_glaze) matByName.mat_honey_glaze.color.set(p.honey);
        if (matByName.mat_honey_bubble) matByName.mat_honey_bubble.color.set(p.bubble);
        if (matByName.mat_honey_iron) matByName.mat_honey_iron.color.set(p.iron);
        if (matByName.mat_honey_nectar) {
            matByName.mat_honey_nectar.color.set(nHex);
            setDayEmissive(matByName.mat_honey_nectar, nHex, 0.20);
            setNightEmissive(matByName.mat_honey_nectar, nHex, 1.45);
        }
    });

    // 1. Primary 3-Tier 2.000m Grid-Locked Structural Wall (Flat X Mating Faces)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const coreH = L.wallH - L.dadoH - L.corniceH;
    const coreMesh = markNamedPart(makeMesh(
        'wall_core_body',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWood
    ));
    coreMesh.position.set(0, L.dadoH + coreH * 0.5, 0);
    animGroup.add(coreMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_beam',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // 2. Side Timber Stiles, Forged Iron Corner Straps & Chunky Rivets (Inset Inside |x| <= 0.992)
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, coreH - 0.016, L.stileD, 0.012, 1, 2.5));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.08, L.stileD + 0.018, 0.008, 1, 2.7));
    const rivetGeo = new THREE.SphereGeometry(0.016, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`frame_post_${tag}`, stileGeo, matTrim));
        stile.position.set(sgn * L.stileX, L.dadoH + coreH * 0.5, 0);
        animGroup.add(stile);

        for (const [bi, by] of [[1, L.dadoH + 0.14], [2, L.wallH - L.corniceH - 0.14]]) {
            const br = makeMesh(`iron_bracket_${tag}_${bi}`, bracketGeo, matIron);
            br.position.set(sgn * L.stileX, by, 0);
            animGroup.add(br);

            for (const fz of [-1, 1]) {
                const rv = makeMesh(`iron_rivet_${tag}_${bi}_${fz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
                rv.position.set(sgn * L.stileX, by, fz * (L.stileD * 0.5 + 0.011));
                animGroup.add(rv);
            }
        }
    }
    stileGeo.dispose();
    bracketGeo.dispose();
    rivetGeo.dispose();

    // 3. Glossy Sticky Honey Glaze Sheets (Front + Back + Top Cap)
    const glazeH = coreH * 0.62;
    const glazeFront = markNamedPart(makeMesh(
        'honey_glaze_front',
        makeRoundedBox(1.58, glazeH, 0.044, 0.018, 2, 2.2),
        matHoney
    ));
    glazeFront.position.set(0, L.wallH - L.corniceH - glazeH * 0.5 + 0.02, L.wallD * 0.5 + 0.010);
    animGroup.add(glazeFront);

    const glazeBack = markNamedPart(makeMesh(
        'honey_glaze_back',
        makeRoundedBox(1.52, glazeH * 0.78, 0.036, 0.016, 2, 2.2),
        matHoney
    ));
    glazeBack.position.set(0, L.wallH - L.corniceH - glazeH * 0.39 + 0.02, -(L.wallD * 0.5 + 0.008));
    animGroup.add(glazeBack);

    const topCap = markNamedPart(makeMesh(
        'honey_top_cap',
        makeRoundedBox(1.90, 0.056, L.corniceD + 0.024, 0.022, 2, 2.15),
        matHoney
    ));
    topCap.position.set(0, L.wallH + 0.016, 0);
    animGroup.add(topCap);

    // 4. Sculpted Hexagonal Honeycomb Clusters (Front + Back + Localized Glowing Nectar Cells)
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a) * L.rHex, Math.sin(a) * L.rHex]);
    }
    const hexDeepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.064, 0.010, { axis: 'z', cornerRadius: 0.012 }));
    const hexInnerPts = hexPts.map(([px, py]) => [px * 0.64, py * 0.64]);
    const hexNectarGeo = makeBeveledExtrude(hexInnerPts, 0.030, 0.006, { axis: 'z', cornerRadius: 0.008 });

    const midY = L.dadoH + coreH * 0.52;
    const dxHex = L.rHex * 1.82;
    const dyHex = L.rHex * 1.58;
    const frontHexLayout = [
        [-1.5, 0.85, true], [-0.5, 0.85, false], [0.5, 0.85, true], [1.5, 0.85, false],
        [-1.0, 0.0, false], [0.0, 0.0, true], [1.0, 0.0, false],
        [-0.5, -0.85, false], [0.5, -0.85, false], [1.5, -0.85, false]
    ];
    for (let i = 0; i < frontHexLayout.length; i++) {
        const [gx, gy, isGlow] = frontHexLayout[i];
        const hx = gx * dxHex;
        const hy = midY + gy * dyHex;
        if (hy < L.dadoH + 0.18 || hy > L.wallH - L.corniceH - 0.16) continue;
        const zJitter = 0.008 + (i % 3) * 0.012;
        const cell = makeMesh(`hex_cell_front_${i + 1}`, hexDeepGeo, matWax);
        cell.position.set(hx, hy, L.wallD * 0.5 + zJitter);
        cell.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(cell);

        if (isGlow) {
            const nectar = makeMesh(`nectar_cell_front_${i + 1}`, hexNectarGeo, matNectar, false);
            nectar.position.set(hx, hy, L.wallD * 0.5 + zJitter + 0.032);
            animGroup.add(nectar);
        }
    }

    const backHexLayout = [
        [-1.0, 0.55, false], [0.0, 0.55, true], [1.0, 0.55, false],
        [-0.5, -0.35, false], [0.5, -0.35, false]
    ];
    for (let i = 0; i < backHexLayout.length; i++) {
        const [gx, gy, isGlow] = backHexLayout[i];
        const hx = gx * dxHex;
        const hy = midY + gy * dyHex;
        if (hy < L.dadoH + 0.18 || hy > L.wallH - L.corniceH - 0.16) continue;
        const zJitter = 0.008 + (i % 2) * 0.010;
        const cell = makeMesh(`hex_cell_back_${i + 1}`, hexDeepGeo, matWax);
        cell.position.set(hx, hy, -(L.wallD * 0.5 + zJitter));
        animGroup.add(cell);

        if (isGlow) {
            const nectar = makeMesh(`nectar_cell_back_${i + 1}`, hexNectarGeo, matNectar, false);
            nectar.position.set(hx, hy, -(L.wallD * 0.5 + zJitter + 0.032));
            animGroup.add(nectar);
        }
    }
    hexDeepGeo.dispose();
    hexNectarGeo.dispose();

    // 5. Dynamic Dripping Honey Tendrils & Teardrop Globules (Driven by dripDensity)
    const dropBlobGeo = makeSmoothBlob(0.052, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 0.92, scaleY: 1.38, scaleZ: 0.85, seed: 31 });
    for (let i = 0; i < L.dripCount; i++) {
        const u = L.dripCount === 1 ? 0.5 : i / (L.dripCount - 1);
        const xPos = -0.70 + u * 1.40 + (rand() - 0.5) * 0.06;
        const topY = L.wallH - L.corniceH * 0.35;
        const dropLen = coreH * (0.34 + 0.48 * ((i * 37 + 13) % 10) / 10);
        const botY = Math.max(L.dadoH + 0.12, topY - dropLen);
        const zBase = L.wallD * 0.5 + 0.034;
        const swayX = (i % 2 === 0 ? 1 : -1) * 0.032;
        const pts = [
            [xPos, topY, zBase - 0.016],
            [xPos + swayX * 0.6, topY - dropLen * 0.35, zBase + 0.012],
            [xPos - swayX * 0.4, topY - dropLen * 0.72, zBase + 0.016],
            [xPos, botY, zBase + 0.008]
        ];
        const rBase = 0.038 + (i % 3) * 0.006;
        const dripGeo = makeTaperedTube(pts, [rBase * 1.25, rBase * 0.78, rBase * 0.62, rBase * 0.95], 10, 7, { capEnds: true });
        const dripMesh = makeMesh(`honey_drip_front_${i + 1}`, dripGeo, matHoney);
        animGroup.add(dripMesh);
        dripGeo.dispose();

        const glob = makeMesh(`honey_drop_tip_${i + 1}`, dropBlobGeo, matHoney);
        glob.position.set(xPos, botY - 0.018, zBase + 0.008);
        animGroup.add(glob);
    }

    const backDripCount = Math.max(2, Math.floor(L.dripCount * 0.55));
    for (let i = 0; i < backDripCount; i++) {
        const u = backDripCount === 1 ? 0.5 : i / (backDripCount - 1);
        const xPos = -0.62 + u * 1.24;
        const topY = L.wallH - L.corniceH * 0.35;
        const dropLen = coreH * (0.28 + 0.36 * ((i * 23 + 7) % 10) / 10);
        const botY = Math.max(L.dadoH + 0.18, topY - dropLen);
        const zBase = -(L.wallD * 0.5 + 0.028);
        const pts = [
            [xPos, topY, zBase + 0.014],
            [xPos + 0.02, topY - dropLen * 0.5, zBase - 0.010],
            [xPos, botY, zBase - 0.006]
        ];
        const dripGeo = makeTaperedTube(pts, [0.042, 0.026, 0.034], 8, 7, { capEnds: true });
        const dripMesh = makeMesh(`honey_drip_back_${i + 1}`, dripGeo, matHoney);
        animGroup.add(dripMesh);
        dripGeo.dispose();
    }
    dropBlobGeo.dispose();

    // 6. Flat-Bottomed Sticky Honey Puddles at Base + Glossy Bubbles
    const puddleGeo = makeLatheProfile([
        [0, 0], [0.22, 0], [0.23, 0.014], [0.19, 0.028], [0.11, 0.036], [0, 0.040]
    ], 14, [1.25, 1.0, 0.85]);
    const puddleCoords = [[-0.48, 0.24, 1.0], [0.28, 0.26, 1.18], [-0.12, -0.23, 0.92]];
    for (let i = 0; i < puddleCoords.length; i++) {
        const [px, pz, sc] = puddleCoords[i];
        const pud = makeMesh(`honey_puddle_${i + 1}`, puddleGeo, matHoney);
        pud.position.set(px, 0, pz);
        pud.scale.set(sc, 1.0, sc);
        animGroup.add(pud);
    }
    puddleGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.032, 10, 8);
    const bubbleCoords = [
        [-0.42, 0.034, 0.28, 1.1], [0.34, 0.032, 0.30, 0.85],
        [-0.52, L.wallH - 0.52, L.wallD * 0.5 + 0.034, 0.9],
        [0.44, L.wallH - 0.68, L.wallD * 0.5 + 0.032, 0.75],
        [0.08, L.wallH + 0.044, 0.06, 1.0]
    ];
    for (let i = 0; i < bubbleCoords.length; i++) {
        const [bx, by, bz, sc] = bubbleCoords[i];
        const bub = makeMesh(`honey_bubble_${i + 1}`, bubbleGeo, matBubble, false);
        bub.position.set(bx, by, bz);
        bub.scale.setScalar(sc);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // 7. Structure Toggle: Overflowing Beehive Crest, Side Wax Clusters & Sticky Warning Sign
    if (L.hasCrest) {
        const crownBlobGeo = makeSmoothBlob(0.16, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.0, scaleX: 1.45, scaleY: 0.68, scaleZ: 1.05, seed: 77 });
        const crownPositions = [[-0.56, 0.02, 0.95], [0.06, -0.02, 1.12], [0.60, 0.03, 0.90]];
        for (let i = 0; i < crownPositions.length; i++) {
            const [cx, cz, sc] = crownPositions[i];
            const blob = makeMesh(`honey_crown_mound_${i + 1}`, crownBlobGeo, matHoney);
            blob.position.set(cx, L.wallH + 0.08, cz);
            blob.scale.setScalar(sc);
            animGroup.add(blob);
        }
        crownBlobGeo.dispose();

        const waxClusterGeo = makeSmoothBlob(0.13, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 0.88, scaleY: 1.25, scaleZ: 0.95, seed: 19 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wc = makeMesh(`wax_buttress_${tag}`, waxClusterGeo, matWax);
            wc.position.set(sgn * 0.72, L.dadoH + 0.14, L.wallD * 0.5 + 0.045);
            animGroup.add(wc);
        }
        waxClusterGeo.dispose();

        const signBoard = markNamedPart(makeMesh(
            'honey_sign_board',
            makeRoundedBox(0.56, 0.28, 0.044, 0.010, 1, 2.5),
            matTrim
        ));
        signBoard.position.set(-0.36, L.wallH - L.corniceH - 0.26, L.wallD * 0.5 + 0.068);
        signBoard.rotation.z = 0.05;
        animGroup.add(signBoard);

        mountSurfaceDecal('honey_sign_decal', signBoard, matSignDecal, [0.48, 0.22], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 8. Modular 2m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.52, L.wallD * 0.5 + 0.055], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_honey_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}