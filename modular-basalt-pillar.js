// Asset: modular_basalt_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: static_diorama
// Sculpted hexagonal columnar basalt monolith with 2m mating plinth, optional lintel & ember braziers.

export const meta = {
    id: 'modular_basalt_pillar',
    name: 'Modular Basalt Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_pillar', 'tiling_colonnade'],
    sceneTags: ['basalt', 'pillar', 'modular', 'dungeon', 'volcanic', 'column', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_basalt', options: ['obsidian_basalt', 'magma_vein', 'mossy_cavern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        columnTier: { type: 'select', group: 'proportion', default: 'monolith', options: ['slender', 'monolith', 'colossal'] },
        hasLintelAndBrackets: { type: 'boolean', group: 'structure', default: true },
        hasBrazierRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Basalt Monolith',
            values: { colorway: 'obsidian_basalt', accentColor: '', wallHeight: 3.0, columnTier: 'monolith', hasLintelAndBrackets: true, hasBrazierRings: true, nightMode: false }
        },
        compact_min: {
            label: 'Slender Free-Standing Pillar',
            values: { colorway: 'obsidian_basalt', accentColor: '', wallHeight: 2.6, columnTier: 'slender', hasLintelAndBrackets: false, hasBrazierRings: false, nightMode: false }
        },
        grand_max: {
            label: 'Colossal Magma Colonnade',
            values: { colorway: 'magma_vein', accentColor: '', wallHeight: 3.6, columnTier: 'colossal', hasLintelAndBrackets: true, hasBrazierRings: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Volcanic Sanctum',
            values: { colorway: 'magma_vein', accentColor: '#FF6B1A', wallHeight: 3.2, columnTier: 'monolith', hasLintelAndBrackets: true, hasBrazierRings: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Cavern Bastion',
            values: { colorway: 'mossy_cavern', accentColor: '#2EE6A6', wallHeight: 3.2, columnTier: 'colossal', hasLintelAndBrackets: false, hasBrazierRings: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_basalt_arch_wall', 'modular_basalt_floor_tile', 'volcanic_ember_brazier', 'obsidian_rune_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_basalt', 'magma_vein', 'mossy_cavern'], 'obsidian_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const columnTier = pick(options.columnTier, ['slender', 'monolith', 'colossal'], 'monolith');
    const hasLintelAndBrackets = options.hasLintelAndBrackets !== undefined ? Boolean(options.hasLintelAndBrackets) : true;
    const hasBrazierRings = options.hasBrazierRings !== undefined ? Boolean(options.hasBrazierRings) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, columnTier, hasLintelAndBrackets, hasBrazierRings, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_basalt: { basalt: '#3D424C', basaltDark: '#2A2E36', trim: '#535A66', iron: '#2C313A', bronze: '#B88A44', ember: '#FF9E2C' },
        magma_vein: { basalt: '#353238', basaltDark: '#232026', trim: '#4C434A', iron: '#2A282E', bronze: '#C7853C', ember: '#FF5E1A' },
        mossy_cavern: { basalt: '#3E4A47', basaltDark: '#2B3532', trim: '#54665E', iron: '#303838', bronze: '#9E8C4E', ember: '#2EE6A6' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_basalt;
    const emberHex = resolveHex(accentColor, pal.ember);

    const tierScale = columnTier === 'slender' ? 0.84 : (columnTier === 'colossal' ? 1.16 : 1.0);
    const lintelH = hasLintelAndBrackets ? 0.30 : 0.0;
    const capTopY = wallHeight - lintelH;
    const plinthH = 0.24;
    const plinthMidH = 0.16;
    const pedestalH = 0.16;
    const shaftBotY = plinthH + plinthMidH + pedestalH - 0.03;
    const capH = 0.34;
    const shaftTopY = capTopY - capH + 0.03;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        baseD: 0.62,
        plinthH,
        plinthMidW: Math.min(1.48, 1.18 * tierScale),
        plinthMidH,
        plinthMidD: 0.72,
        pedestalH,
        rPedestal: Math.min(0.56, 0.44 * tierScale),
        rCore: Math.min(0.36, 0.28 * tierScale),
        rCluster: Math.min(0.185, 0.145 * tierScale),
        clusterOrbit: Math.min(0.35, 0.275 * tierScale),
        shaftBotY,
        shaftTopY,
        shaftH: Math.max(1.2, shaftTopY - shaftBotY),
        capH,
        capTopY,
        rCap: Math.min(0.54, 0.43 * tierScale),
        abacusW: Math.min(1.12, 0.90 * tierScale),
        abacusH: 0.12,
        abacusD: Math.min(0.98, 0.82 * tierScale),
        lintelH,
        lintelD: 0.56
    });

    const matBasalt = makeMat('mat_basalt_core', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBasaltDark = makeMat('mat_basalt_dark', 'stone_mineral', {
        color: pal.basaltDark, roughness: 0.84, metalness: 0.06,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_basalt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.05,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_basalt_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBronze = makeMat('mat_basalt_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_basalt_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.30,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_basalt_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(218, 178, 108, 0.88)';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = 'rgba(255, 168, 72, 0.72)';
        ctx.lineWidth = 4;
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI / 6;
            const px = cx + Math.cos(a) * 58;
            const py = cy + Math.sin(a) * 58;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - 42);
        ctx.lineTo(cx, cy + 42);
        ctx.moveTo(cx - 26, cy - 12);
        ctx.lineTo(cx, cy - 34);
        ctx.lineTo(cx + 26, cy - 12);
        ctx.moveTo(cx - 26, cy + 12);
        ctx.lineTo(cx, cy + 34);
        ctx.lineTo(cx + 26, cy + 12);
        ctx.stroke();
        for (const sx of [-135, 135]) {
            ctx.beginPath();
            ctx.moveTo(cx + sx, cy - 28);
            ctx.lineTo(cx + sx + 18, cy);
            ctx.lineTo(cx + sx, cy + 28);
            ctx.lineTo(cx + sx - 18, cy);
            ctx.closePath();
            ctx.stroke();
        }
    }, {
        width: 512, height: 192, roughness: 0.42, metalness: 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.14,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_basalt;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_basalt_core) matByName.mat_basalt_core.color.set(p.basalt);
        if (matByName.mat_basalt_dark) matByName.mat_basalt_dark.color.set(p.basaltDark);
        if (matByName.mat_basalt_trim) matByName.mat_basalt_trim.color.set(p.trim);
        if (matByName.mat_basalt_iron) matByName.mat_basalt_iron.color.set(p.iron);
        if (matByName.mat_basalt_bronze) matByName.mat_basalt_bronze.color.set(p.bronze);
        if (matByName.mat_basalt_ember) {
            matByName.mat_basalt_ember.color.set(eHex);
            setDayEmissive(matByName.mat_basalt_ember, eHex, 0.30);
            setNightEmissive(matByName.mat_basalt_ember, eHex, 1.55);
        }
        if (matByName.mat_basalt_rune_decal) {
            setDayEmissive(matByName.mat_basalt_rune_decal, eHex, 0.14);
            setNightEmissive(matByName.mat_basalt_rune_decal, eHex, 0.95);
        }
    });

    const makeHexPts = (r, rotRad = 0) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = rotRad + (i * Math.PI) / 3;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const makeHexColumnGeo = (r, h, bevel = 0.012, rotRad = 0) => {
        const raw = makeBeveledExtrude(makeHexPts(r, rotRad), h, bevel, {
            axis: 'y', cornerRadius: 0.008, bevelSegments: 2
        });
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.16, 0.45);
    };

    // 1. Base 2.000m Mating Plinth & Stepped Pedestal
    const plinthSlab = markNamedPart(makeMesh(
        'plinth_bridge_slab',
        makeRoundedBox(L.wallW, L.plinthH, L.baseD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matBasaltDark
    ));
    plinthSlab.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthSlab);

    const plinthMid = markNamedPart(makeMesh(
        'plinth_step_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthMidW, L.plinthMidH, L.plinthMidD, 0.016, 2, 2.5)),
        matTrim
    ));
    plinthMid.position.set(0, L.plinthH + L.plinthMidH * 0.5 - 0.012, 0);
    animGroup.add(plinthMid);

    const pedGeo = makeHexColumnGeo(L.rPedestal, L.pedestalH, 0.014, Math.PI / 6);
    const pedestal = markNamedPart(makeMesh('plinth_hex_pedestal', pedGeo, matBasalt));
    pedestal.position.set(0, L.plinthH + L.plinthMidH + L.pedestalH * 0.5 - 0.024, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    mountSurfaceDecal('decal_rune_front', plinthMid, matRuneDecal, [Math.min(0.62, L.plinthMidW * 0.56), L.plinthMidH * 0.72], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('decal_rune_back', plinthMid, matRuneDecal, [Math.min(0.62, L.plinthMidW * 0.56), L.plinthMidH * 0.72], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Flanking volcanic basalt column stubs & side outcrops (strictly inside |x| <= 0.94m)
    const stubSpecs = [
        { name: 'basalt_stub_fl', x: -0.44 * tierScale, z: 0.24, r: 0.115 * tierScale, h: 0.56, mat: matBasaltDark },
        { name: 'basalt_stub_fr', x: 0.46 * tierScale, z: 0.22, r: 0.105 * tierScale, h: 0.44, mat: matBasalt },
        { name: 'basalt_stub_bl', x: -0.45 * tierScale, z: -0.23, r: 0.110 * tierScale, h: 0.48, mat: matBasalt },
        { name: 'basalt_stub_br', x: 0.44 * tierScale, z: -0.24, r: 0.120 * tierScale, h: 0.62, mat: matBasaltDark },
        { name: 'basalt_outcrop_l', x: -0.76, z: 0.06, r: 0.125, h: 0.36, mat: matBasalt },
        { name: 'basalt_outcrop_r', x: 0.76, z: -0.05, r: 0.120, h: 0.40, mat: matBasaltDark }
    ];
    for (const st of stubSpecs) {
        const clampedX = Math.max(-0.82, Math.min(0.82, st.x));
        const g = makeHexColumnGeo(st.r, st.h, 0.010, 0);
        const m = makeMesh(st.name, g, st.mat);
        m.position.set(clampedX, L.plinthH + st.h * 0.5 - 0.02, st.z);
        animGroup.add(m);
        g.dispose();
    }

    // 2. Hero Central Hexagonal Basalt Monolith & 6 Clustered Ribs
    const coreGeo = makeHexColumnGeo(L.rCore, L.shaftH, 0.014, Math.PI / 6);
    const coreMesh = markNamedPart(makeMesh('pillar_core_hex', coreGeo, matBasalt));
    coreMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const clusterHeightFracs = [1.0, 0.86, 0.94, 1.0, 0.82, 0.92];
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const hFrac = clusterHeightFracs[i];
        const ribH = L.shaftH * hFrac;
        const ribGeo = makeHexColumnGeo(L.rCluster, ribH, 0.010, ang);
        const ribMat = i % 2 === 0 ? matBasaltDark : matBasalt;
        const rib = makeMesh(`shaft_cluster_${i + 1}`, ribGeo, ribMat);
        rib.position.set(
            Math.cos(ang) * L.clusterOrbit,
            L.shaftBotY + ribH * 0.5,
            Math.sin(ang) * L.clusterOrbit
        );
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Carved stone collar courses (stepped radially to prevent coplanar overlap)
    const collarLowerGeo = makeHexColumnGeo(L.rCore + L.rCluster * 0.92, 0.13, 0.012, Math.PI / 6);
    const collarLower = markNamedPart(makeMesh('collar_lower_hex', collarLowerGeo, matTrim));
    collarLower.position.set(0, L.shaftBotY + 0.24, 0);
    animGroup.add(collarLower);
    collarLowerGeo.dispose();

    const collarUpperGeo = makeHexColumnGeo(L.rCore + L.rCluster * 0.92, 0.13, 0.012, Math.PI / 6);
    const collarUpper = markNamedPart(makeMesh('collar_upper_hex', collarUpperGeo, matTrim));
    collarUpper.position.set(0, L.shaftTopY - 0.24, 0);
    animGroup.add(collarUpper);
    collarUpperGeo.dispose();

    // 4 Localized Volcanic Fissure Vein Strips tucked into inter-column valleys
    const veinH = L.shaftH * 0.54;
    const veinGeo = makeFaceted(makeRoundedBox(0.036, veinH, 0.036, 0.006, 1, 2.4));
    const veinAngles = [
        { tag: 'f', ang: Math.PI * 0.5 },
        { tag: 'b', ang: -Math.PI * 0.5 },
        { tag: 'l', ang: Math.PI / 6 },
        { tag: 'r', ang: (5 * Math.PI) / 6 }
    ];
    for (const v of veinAngles) {
        const rVein = L.clusterOrbit + L.rCluster * 0.42;
        const vm = makeMesh(`vein_strip_${v.tag}`, veinGeo, matEmber, false);
        vm.position.set(Math.cos(v.ang) * rVein, L.shaftBotY + L.shaftH * 0.48, Math.sin(v.ang) * rVein);
        vm.rotation.y = -v.ang + Math.PI * 0.25;
        animGroup.add(vm);
    }
    veinGeo.dispose();

    // 3. Stepped Basalt Capital & Abacus
    const capNeckGeo = makeHexColumnGeo(L.rCap * 0.84, 0.11, 0.012, 0);
    const capNeck = makeMesh('capital_neck_hex', capNeckGeo, matBasaltDark);
    capNeck.position.set(0, L.capTopY - L.capH + 0.06, 0);
    animGroup.add(capNeck);
    capNeckGeo.dispose();

    const capFlareGeo = makeHexColumnGeo(L.rCap, 0.14, 0.014, Math.PI / 6);
    const capFlare = markNamedPart(makeMesh('capital_flare_main', capFlareGeo, matTrim));
    capFlare.position.set(0, L.capTopY - L.abacusH - 0.055, 0);
    animGroup.add(capFlare);
    capFlareGeo.dispose();

    const abacusTopEmbed = hasLintelAndBrackets ? 0.014 : 0.0;
    const abacus = markNamedPart(makeMesh(
        'capital_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusD, 0.014, 2, 2.5)),
        matBasaltDark
    ));
    abacus.position.set(0, L.capTopY - L.abacusH * 0.5 + abacusTopEmbed, 0);
    animGroup.add(abacus);

    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.15, 0.14, 0.010, 1, 2.5));
    for (const [ci, cx, cz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const corb = makeMesh(`cap_corbel_${ci}`, corbelGeo, matBasalt);
        corb.position.set(
            cx * (L.abacusW * 0.5 - 0.11),
            L.capTopY - L.abacusH - 0.065,
            cz * (L.abacusD * 0.5 - 0.11)
        );
        animGroup.add(corb);
    }
    corbelGeo.dispose();

    // 4. Optional Structure: 2.000m Mating Lintel Beam, Corbel Brackets & Keystones
    if (hasLintelAndBrackets) {
        const lintel = markNamedPart(makeMesh(
            'lintel_main_beam',
            makeRoundedBox(L.wallW, L.lintelH, L.lintelD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matBasalt
        ));
        lintel.position.set(0, L.wallH - L.lintelH * 0.5, 0);
        animGroup.add(lintel);

        const crownStrip = markNamedPart(makeMesh(
            'lintel_crown_strip',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.068, L.lintelD + 0.044, 0.010, 1, 2.5)),
            matTrim
        ));
        crownStrip.position.set(0, L.wallH - 0.050, 0);
        animGroup.add(crownStrip);

        const bracketPts = [[-0.22, 0.14], [0.22, 0.14], [0.22, -0.02], [-0.06, -0.18], [-0.22, -0.18]];
        const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.24, 0.012, { axis: 'z', cornerRadius: 0.010 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            const br = makeMesh(`lintel_bracket_${tag}`, bracketGeo, matBasaltDark);
            br.position.set(sgn * (L.abacusW * 0.5 + 0.11), L.capTopY - 0.12, 0);
            if (sgn < 0) br.rotation.y = Math.PI;
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const keyPts = [[-0.13, 0.14], [0.13, 0.14], [0.09, -0.13], [-0.09, -0.13]];
        const keyGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(keyPts, 0.06, 0.010, { axis: 'z', cornerRadius: 0.008 })));
        for (const [ktag, kz] of [['f', L.lintelD * 0.5 + 0.02], ['b', -(L.lintelD * 0.5 + 0.02)]]) {
            const km = makeMesh(`lintel_keystone_${ktag}`, keyGeo, matTrim);
            km.position.set(0, L.wallH - L.lintelH * 0.54, kz);
            animGroup.add(km);
        }
        keyGeo.dispose();

        const recessGeo = makeRecessedPanel(0.42, 0.14, 0.04, 0.032, 0.022, 0.006, { face: '+z' });
        for (const [rtag, rx] of [['l', -0.68], ['r', 0.68]]) {
            const rm = makeMesh(`lintel_recess_${rtag}`, recessGeo, matBasaltDark);
            rm.position.set(rx, L.wallH - L.lintelH * 0.56, L.lintelD * 0.5 + 0.008);
            animGroup.add(rm);
        }
        recessGeo.dispose();
    }

    // 5. Optional Structure: Forged Iron Clamp Rings, Rivets & Dual Volcanic Ember Braziers
    if (hasBrazierRings) {
        const rBand = L.clusterOrbit + L.rCluster * 0.88;
        const bandGeo = makeHexColumnGeo(rBand, 0.082, 0.008, Math.PI / 6);
        for (const [btag, by] of [['lower', L.shaftBotY + L.shaftH * 0.30], ['upper', L.shaftBotY + L.shaftH * 0.70]]) {
            const bm = markNamedPart(makeMesh(`iron_band_${btag}`, bandGeo, matIron));
            bm.position.set(0, by, 0);
            animGroup.add(bm);
        }
        bandGeo.dispose();

        const rivetGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 + Math.PI / 6;
            const rv = makeMesh(`iron_rivet_${i + 1}`, rivetGeo, matBronze);
            rv.position.set(Math.cos(ang) * (rBand - 0.015), L.shaftBotY + L.shaftH * 0.70, Math.sin(ang) * (rBand - 0.015));
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        const bowlProfile = [
            [0.0, 0.0],
            [0.048, 0.0],
            [0.072, 0.025],
            [0.125, 0.085],
            [0.132, 0.115],
            [0.105, 0.115],
            [0.088, 0.068],
            [0.0, 0.056]
        ];
        const bowlGeo = makeLatheProfile(bowlProfile, 10);
        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072, 0)));
        const armGeo = makeRoundedBox(0.062, 0.068, 0.24, 0.010, 1, 2.6);
        const brazierY = L.shaftBotY + L.shaftH * 0.68;
        const zMount = L.clusterOrbit + L.rCluster * 0.78;

        for (const [stag, sgn] of [['f', 1], ['b', -1]]) {
            const arm = makeMesh(`brazier_bracket_${stag}`, armGeo, matIron);
            arm.position.set(0, brazierY, sgn * (zMount + 0.08));
            animGroup.add(arm);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${stag}`, bowlGeo, matIron));
            bowl.position.set(0, brazierY + 0.022, sgn * (zMount + 0.17));
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_${stag}`, emberGeo, matEmber, false);
            ember.position.set(0, brazierY + 0.125, sgn * (zMount + 0.17));
            ember.scale.set(1.0, 1.32, 1.0);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        armGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_basalt_pillar', type: 'box', parentNode: animGroup, layer: 'architecture' });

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