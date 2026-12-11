// Asset: arena_rope_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m Grid-Locked Arena Rope Barrier) | Rig: static_diorama
// Sculpted Hardwood/Iron Stanchions, Catenary Braided Ropes, Turnbuckles, Crest Plaque & Post Beacons

export const meta = {
    id: 'arena_rope_fence',
    name: 'Arena Rope Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'arena_barrier', 'tiling_fence'],
    sceneTags: ['arena', 'rope', 'fence', 'barrier', 'ring', 'stadium', 'modular', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'championship_red', options: ['championship_red', 'royal_cobalt', 'gladiator_hemp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postHeight: { type: 'number', group: 'proportion', default: 1.18, min: 0.96, max: 1.42, step: 0.06 },
        ropeRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPostBeacons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Championship Ring Fence', values: { colorway: 'championship_red', accentColor: '', postHeight: 1.18, ropeRows: 3, hasPostBeacons: true, nightMode: false } },
        compact_min: { label: 'Low Training Hemp Barrier', values: { colorway: 'gladiator_hemp', accentColor: '', postHeight: 0.96, ropeRows: 2, hasPostBeacons: false, nightMode: false } },
        grand_max: { label: 'Grand 4-Rope Royal Ring', values: { colorway: 'royal_cobalt', accentColor: '', postHeight: 1.42, ropeRows: 4, hasPostBeacons: true, nightMode: false } },
        night_or_state: { label: 'Lit Night Championship', values: { colorway: 'championship_red', accentColor: '#FF9E2C', postHeight: 1.24, ropeRows: 3, hasPostBeacons: true, nightMode: true } },
        alt_silhouette: { label: 'Tall Gladiator 4-Rope', values: { colorway: 'gladiator_hemp', accentColor: '#00E5FF', postHeight: 1.30, ropeRows: 4, hasPostBeacons: false, nightMode: false } }
    },
    relatedAssets: ['arena_corner_turnbuckle_post', 'arena_wooden_bleacher_section', 'arena_champion_bell_stand', 'arena_banner_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['championship_red', 'royal_cobalt', 'gladiator_hemp'], 'championship_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postHeight = clamp(options.postHeight, 0.96, 1.42, 1.18);
    const ropeRows = clampInt(options.ropeRows, 2, 4, 3);
    const hasPostBeacons = options.hasPostBeacons !== undefined ? Boolean(options.hasPostBeacons) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, postHeight, ropeRows, hasPostBeacons, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        championship_red: {
            stone: '#6B727E',
            wood: '#6E4726',
            rope: '#C93B4B',
            leather: '#4E301B',
            iron: '#363D47',
            brass: '#D4A24C',
            plaque: '#2E3440',
            glow: '#FF9E2C'
        },
        royal_cobalt: {
            stone: '#76808E',
            wood: '#5A3A22',
            rope: '#2F6FD6',
            leather: '#3B281B',
            iron: '#323944',
            brass: '#DFB15B',
            plaque: '#26344B',
            glow: '#00E5FF'
        },
        gladiator_hemp: {
            stone: '#9C8D79',
            wood: '#7C5330',
            rope: '#C8A56B',
            leather: '#5A3A22',
            iron: '#3A3E44',
            brass: '#C99342',
            plaque: '#463322',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.championship_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        curbH: 0.11,
        curbD: 0.28,
        curbCapH: 0.032,
        curbCapD: 0.236,
        postX: 0.84,
        postH: postHeight,
        shoeW: 0.236,
        shoeH: 0.115,
        shoeD: 0.248,
        rPostBase: 0.076,
        rPostTop: 0.062,
        rRope: 0.028,
        ropeSag: 0.048,
        yRopeBot: 0.36,
        yRopeTop: postHeight - 0.14,
        plaqueW: 0.28,
        plaqueH: 0.19,
        plaqueD: 0.078,
        ropeRows,
        hasPostBeacons
    });

    const matStone = makeMat('mat_curb_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.postH],
        weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_post_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        aoYRange: [0, L.postH]
    });
    const matRope = makeMat('mat_rope_fiber', 'cloth_accent', {
        color: pal.rope,
        roughness: 0.82,
        metalness: 0.02,
        microTexture: true,
        microKind: 'woven_basket'
    });
    const matLeather = makeMat('mat_leather_wrap', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.66,
        metalness: 0.04,
        microTexture: true,
        microKind: 'leather'
    });
    const matIron = makeMat('mat_iron_bracket', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matPlaque = makeMat('mat_plaque_body', 'primary_surface', {
        color: pal.plaque,
        roughness: 0.44,
        metalness: 0.12
    });
    const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_arena_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaque;
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.strokeStyle = pal.rope;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(44, h * 0.30);
        ctx.lineTo(w - 44, h * 0.30);
        ctx.moveTo(44, h * 0.72);
        ctx.lineTo(w - 44, h * 0.72);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA', w * 0.5, h * 0.52, w - 96);
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.18, 16, 0, Math.PI * 2);
        ctx.arc(w * 0.5, h * 0.84, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 384, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.championship_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_curb_stone) matByName.mat_curb_stone.color.set(p.stone);
        if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
        if (matByName.mat_rope_fiber) matByName.mat_rope_fiber.color.set(p.rope);
        if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
        if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_plaque_body) matByName.mat_plaque_body.color.set(p.plaque);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.32);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.65);
        }
    });

    // 1. Continuous 2.000m Grid-Locked Arena Curb Plinth (flat x = ±1.000m mating faces)
    const curbBase = markNamedPart(makeMesh(
        'arena_curb_base',
        makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.012, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }),
        matStone
    ));
    curbBase.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbBase);

    const curbCap = markNamedPart(makeMesh(
        'arena_curb_cap',
        makeRoundedBox(L.spanW - 0.008, L.curbCapH, L.curbCapD, 0.010, { segments: 2, smoothness: 2.4 }),
        matIron
    ));
    curbCap.position.set(0, L.curbH + L.curbCapH * 0.5 - 0.006, 0);
    animGroup.add(curbCap);

    const trimPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18, 0.056, 0.018, 0.006, 1, 2.5));
    for (const zSgn of [1, -1]) {
        const tag = zSgn > 0 ? 'front' : 'back';
        const plate = makeMesh(`curb_trim_${tag}`, trimPlateGeo, matBrass);
        plate.position.set(0, L.curbH * 0.52, zSgn * (L.curbD * 0.5 + 0.004));
        animGroup.add(plate);
    }
    trimPlateGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.044, 0.046, 0.008, 1, 2.5));
    for (const xPos of [-0.46, 0.46]) {
        const tag = xPos < 0 ? 'l' : 'r';
        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const cleat = makeMesh(`curb_cleat_${tag}_${zTag}`, cleatGeo, matIron);
            cleat.position.set(xPos, L.curbH + L.curbCapH - 0.008, zSgn * (L.curbCapD * 0.42));
            animGroup.add(cleat);
        }
    }
    cleatGeo.dispose();

    // 2. Twin Sculpted Arena Stanchion Posts (strictly inset within |x| <= 0.998m)
    const shaftY0 = L.curbH + L.shoeH - 0.018;
    const shaftH = L.postH - shaftY0;
    const postLathePts = [
        [0, 0],
        [L.rPostBase * 1.12, 0],
        [L.rPostBase * 1.12, 0.036],
        [L.rPostBase, 0.058],
        [L.rPostBase * 0.94, shaftH * 0.35],
        [L.rPostTop * 1.04, shaftH * 0.72],
        [L.rPostTop * 1.14, shaftH * 0.84],
        [L.rPostTop * 0.96, shaftH * 0.90],
        [L.rPostTop * 1.16, shaftH - 0.025],
        [L.rPostTop * 1.16, shaftH],
        [0, shaftH]
    ];
    const postShaftGeo = makeLatheProfile(postLathePts, lodSeg(14, 10), null, 34);
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoeW, L.shoeH, L.shoeD, 0.014, { segments: 2, smoothness: 2.45, taper: 0.92 }));
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPostBase * 1.24, 0], [L.rPostBase * 1.28, 0.022],
        [L.rPostBase * 1.24, 0.056], [L.rPostBase * 1.12, 0.068], [0, 0.068]
    ], lodSeg(14, 10), null, 32);
    const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);
    const capDomeGeo = makeLatheProfile([
        [0, 0], [L.rPostTop * 1.32, 0], [L.rPostTop * 1.36, 0.024],
        [L.rPostTop * 1.12, 0.052], [L.rPostTop * 0.78, 0.092],
        [L.rPostTop * 0.34, 0.118], [0, 0.128]
    ], lodSeg(14, 10), null, 32);
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [L.rPostTop * 1.34, 0], [L.rPostTop * 1.38, 0.026],
        [L.rPostTop * 1.08, 0.048], [0, 0.048]
    ], lodSeg(12, 8), null, 32);
    const beaconHatGeo = makeLatheProfile([
        [0, 0], [L.rPostTop * 1.36, 0], [L.rPostTop * 1.24, 0.026],
        [L.rPostTop * 0.68, 0.064], [L.rPostTop * 0.24, 0.096], [0, 0.108]
    ], lodSeg(12, 8), null, 32);
    const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const shoe = markNamedPart(makeMesh(`post_shoe_${tag}`, shoeGeo, matIron));
        shoe.position.set(px, L.curbH + L.shoeH * 0.5 - 0.008, 0);
        animGroup.add(shoe);

        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            for (const rOff of [-0.065, 0.065]) {
                const rv = makeMesh(`shoe_rivet_${tag}_${zTag}_${rOff < 0 ? 1 : 2}`, rivetGeo, matBrass);
                rv.position.set(px + rOff, L.curbH + 0.048, zSgn * (L.shoeD * 0.49));
                animGroup.add(rv);
            }
        }

        const shaft = markNamedPart(makeMesh(`post_column_${tag}`, postShaftGeo, matWood));
        shaft.position.set(px, shaftY0, 0);
        shaft.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(shaft);

        const botCollar = makeMesh(`post_collar_bot_${tag}`, collarGeo, matBrass);
        botCollar.position.set(px, shaftY0 + 0.015, 0);
        animGroup.add(botCollar);

        const topCollar = makeMesh(`post_collar_top_${tag}`, collarGeo, matIron);
        topCollar.position.set(px, L.postH - 0.088, 0);
        animGroup.add(topCollar);

        if (L.hasPostBeacons) {
            const bBase = markNamedPart(makeMesh(`post_beacon_base_${tag}`, beaconBaseGeo, matBrass));
            bBase.position.set(px, L.postH - 0.008, 0);
            animGroup.add(bBase);

            const beaconY = L.postH + 0.095;
            const crystal = markNamedPart(makeMesh(`post_beacon_core_${tag}`, crystalGeo, matBeacon, false));
            crystal.position.set(px, beaconY, 0);
            crystal.scale.set(0.88, 1.24, 0.88);
            animGroup.add(crystal);

            const bHat = makeMesh(`post_beacon_cap_${tag}`, beaconHatGeo, matBrass);
            bHat.position.set(px, L.postH + 0.148, 0);
            animGroup.add(bHat);

            const rCage = L.rPostTop * 1.12;
            for (let ci = 0; ci < 4; ci++) {
                const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
                const cx = px + Math.cos(ang) * rCage;
                const cz = Math.sin(ang) * rCage;
                makeStrutBetween(
                    `beacon_bar_${tag}_${ci + 1}`,
                    [cx, L.postH + 0.028, cz],
                    [cx, L.postH + 0.162, cz],
                    0.008,
                    matIron,
                    { embed: 0.010, radialSeg: 6, parent: animGroup }
                );
            }
        } else {
            const cap = markNamedPart(makeMesh(`post_finial_${tag}`, capDomeGeo, matBrass));
            cap.position.set(px, L.postH - 0.008, 0);
            animGroup.add(cap);
        }
    }

    postShaftGeo.dispose();
    shoeGeo.dispose();
    collarGeo.dispose();
    rivetGeo.dispose();
    capDomeGeo.dispose();
    beaconBaseGeo.dispose();
    beaconHatGeo.dispose();
    crystalGeo.dispose();

    // 3. Catenary Braided Arena Ropes + Turnbuckles + Anchor Rings
    const turnbuckleGeo = makeLatheProfile([
        [0, 0], [0.022, 0], [0.026, 0.016], [0.024, 0.072],
        [0.032, 0.088], [0.034, 0.106], [0.026, 0.118], [0, 0.118]
    ], lodSeg(10, 8), null, 30);
    const eyeRingGeo = new THREE.TorusGeometry(0.032, 0.009, 6, 12);
    const wrapBandGeo = makeLatheProfile([
        [0, 0], [L.rRope * 1.18, 0], [L.rRope * 1.24, 0.016],
        [L.rRope * 1.24, 0.044], [L.rRope * 1.18, 0.060], [0, 0.060]
    ], lodSeg(10, 8), null, 32);

    const ropeYs = [];
    for (let ri = 0; ri < L.ropeRows; ri++) {
        const t = L.ropeRows === 1 ? 0.5 : ri / (L.ropeRows - 1);
        const yAnchor = L.yRopeBot + t * (L.yRopeTop - L.yRopeBot);
        ropeYs.push(yAnchor);

        const sag = L.ropeSag * (1.0 - t * 0.22);
        const xSpanStart = -L.postX + 0.155;
        const xSpanEnd = L.postX - 0.155;
        const pts = [];
        const samples = 13;
        for (let si = 0; si < samples; si++) {
            const u = si / (samples - 1);
            const x = xSpanStart + u * (xSpanEnd - xSpanStart);
            const y = yAnchor - sag * 4.0 * u * (1.0 - u);
            pts.push([x, y, 0]);
        }

        const ropeGeo = makeTaperedTube(pts, L.rRope, lodSeg(20, 12), lodSeg(10, 8), { capEnds: true });
        const ropeMesh = markNamedPart(makeMesh(`arena_rope_${ri + 1}`, ropeGeo, matRope));
        animGroup.add(ropeMesh);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const anchorX = sgn * (L.postX - L.rPostTop * 0.92);

            const ring = makeMesh(`rope_ring_${ri + 1}_${tag}`, eyeRingGeo, matIron);
            ring.position.set(anchorX, yAnchor, 0);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(ring);

            const tb = makeMesh(`rope_turnbuckle_${ri + 1}_${tag}`, turnbuckleGeo, matBrass);
            tb.position.set(sgn * (L.postX - 0.072), yAnchor, 0);
            tb.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            animGroup.add(tb);

            const outStub = makeMesh(`outer_link_${ri + 1}_${tag}`, eyeRingGeo, matIron);
            outStub.position.set(sgn * (L.postX + L.rPostTop * 1.06), yAnchor, 0);
            outStub.rotation.y = Math.PI * 0.5;
            outStub.scale.setScalar(0.86);
            animGroup.add(outStub);

            const wrapU = sgn < 0 ? 0.24 : 0.76;
            const wx = xSpanStart + wrapU * (xSpanEnd - xSpanStart);
            const wy = yAnchor - sag * 4.0 * wrapU * (1.0 - wrapU);
            const wrap = makeMesh(`rope_wrap_${ri + 1}_${tag}`, wrapBandGeo, matLeather);
            wrap.position.set(wx - 0.03, wy, 0);
            wrap.rotation.z = -Math.PI * 0.5;
            animGroup.add(wrap);
        }
    }

    turnbuckleGeo.dispose();
    eyeRingGeo.dispose();
    wrapBandGeo.dispose();

    // 4. Center Vertical Rope-Spacer Strap & Dual-Sided Arena Crest Plaque
    const yBotCenter = ropeYs[0] - L.ropeSag;
    const yTopCenter = ropeYs[ropeYs.length - 1] - L.ropeSag * 0.78;
    const strapH = (yTopCenter - yBotCenter) + 0.09;
    const yMidCenter = (yTopCenter + yBotCenter) * 0.5;

    const strapMesh = markNamedPart(makeMesh(
        'center_spacer_strap',
        makeRoundedBox(0.068, strapH, 0.066, 0.010, 2, 2.4),
        matLeather
    ));
    strapMesh.position.set(0, yMidCenter, 0);
    animGroup.add(strapMesh);

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.036, 0.074, 0.006, 1, 2.5));
    for (let bi = 0; bi < ropeYs.length; bi++) {
        const t = ropeYs.length === 1 ? 0.5 : bi / (ropeYs.length - 1);
        const sag = L.ropeSag * (1.0 - t * 0.22);
        const by = ropeYs[bi] - sag;
        if (Math.abs(by - yMidCenter) > L.plaqueH * 0.42) {
            const bkl = makeMesh(`strap_clasp_${bi + 1}`, buckleGeo, matBrass);
            bkl.position.set(0, by, 0);
            animGroup.add(bkl);
        }
    }
    buckleGeo.dispose();

    const plaqueMesh = markNamedPart(makeMesh(
        'arena_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.012, 2, 2.45)),
        matPlaque
    ));
    plaqueMesh.position.set(0, yMidCenter, 0);
    animGroup.add(plaqueMesh);

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW + 0.022, L.plaqueH + 0.022, L.plaqueD - 0.018, 0.012, 2, 2.4));
    const plaqueFrame = makeMesh('arena_crest_frame', plaqueFrameGeo, matBrass);
    plaqueFrame.position.set(0, yMidCenter, 0);
    animGroup.add(plaqueFrame);

    mountSurfaceDecal('arena_crest_front', plaqueMesh, matCrestDecal, [L.plaqueW * 0.88, L.plaqueH * 0.86], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('arena_crest_back', plaqueMesh, matCrestDecal, [L.plaqueW * 0.88, L.plaqueH * 0.86], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Subtle hero asymmetry: braided tie-off tassel hanging from right post upper collar
    const tasselPts = [
        [L.postX - 0.078, L.yRopeTop - 0.01, 0.056],
        [L.postX - 0.094, L.yRopeTop - 0.09, 0.072],
        [L.postX - 0.088, L.yRopeTop - 0.17, 0.068]
    ];
    const tasselMesh = makeMesh('post_tie_tassel', makeTaperedTube(tasselPts, [0.014, 0.018, 0.010], 10, 7, { capEnds: true }), matRope);
    animGroup.add(tasselMesh);

    // 5. Modular 2.000m Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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