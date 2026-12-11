// Asset: spire_pylon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark (24-34m Monumental Sci-Fi Relay Spire Pylon)
// Rig: static_diorama + spinning core_pivot | Hero Asymmetry: Side Telemetry Mast

export const meta = {
    id: 'spire_pylon',
    name: 'Spire Pylon',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'energy_relay'],
    sceneTags: ['landmark', 'spire', 'pylon', 'scifi', 'tower', 'relay', 'space', 'monument'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_cyan', options: ['titanium_cyan', 'obsidian_amber', 'orbital_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titanium Relay Spire',
            values: { colorway: 'titanium_cyan', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Beacon Pylon',
            values: { colorway: 'obsidian_amber', accentColor: '', spireRatio: 0.9, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Orbital Spire',
            values: { colorway: 'titanium_cyan', accentColor: '', spireRatio: 1.1, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Night Overdrive Pylon',
            values: { colorway: 'obsidian_amber', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Magenta Array Tower',
            values: { colorway: 'orbital_magenta', accentColor: '#FF3B6B', spireRatio: 1.1, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_landing_pad', 'colony_comm_dish', 'space_cargo_rover', 'energy_conduit_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_cyan', 'obsidian_amber', 'orbital_magenta'], 'titanium_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        titanium_cyan: { armor: '#D6DEE8', dark: '#2F3744', metal: '#9AA8BA', stone: '#495260', glow: '#00E5FF' },
        obsidian_amber: { armor: '#38404E', dark: '#222730', metal: '#C89B4C', stone: '#313742', glow: '#FF9E2C' },
        orbital_magenta: { armor: '#E4DFEC', dark: '#302A3D', metal: '#A8B2C4', stone: '#474257', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.45;
    const bSeg = Math.max(2, roleProfile.bevelSegments || 2);

    const apronH = 0.48 * S;
    const plinthH = 1.50 * S;
    const plinthTopY = apronH + plinthH - 0.04 * S;
    const tier2H = 2.50 * S;
    const shaftBaseY = plinthTopY + tier2H - 0.06 * S;
    const shaftH = 18.0 * S * spireRatio;
    const shaftTopY = shaftBaseY + shaftH;
    const crownH = 4.20 * S * spireRatio;
    const coreY = shaftTopY + crownH * 0.48;
    const apexBaseY = shaftTopY + crownH - 0.12 * S;
    const apexH = 2.40 * S * spireRatio;

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        apronW: 10.8 * S,
        apronH,
        plinthW: 9.4 * S,
        plinthH,
        plinthTopY,
        tier2W: 6.8 * S,
        tier2H,
        shaftW: 4.3 * S,
        shaftH,
        shaftTaper: 0.48,
        shaftBaseY,
        shaftTopY,
        crownH,
        coreY,
        apexBaseY,
        apexH,
        rCore: 0.74 * S,
        rBeacon: 0.30 * S,
        rDish: 0.88 * S
    });

    const matArmor = makeMat('mat_pylon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDark = makeMat('mat_pylon_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.82, metalness: 0.08,
        microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_pylon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStone = makeMat('mat_pylon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matGlow = makeMat('mat_pylon_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pylon_armor) matByName.mat_pylon_armor.color.set(p.armor);
        if (matByName.mat_pylon_dark) matByName.mat_pylon_dark.color.set(p.dark);
        if (matByName.mat_pylon_metal) matByName.mat_pylon_metal.color.set(p.metal);
        if (matByName.mat_pylon_stone) matByName.mat_pylon_stone.color.set(p.stone);
        if (matByName.mat_pylon_core) {
            matByName.mat_pylon_core.color.set(g);
            setDayEmissive(matByName.mat_pylon_core, g, 0.40);
            setNightEmissive(matByName.mat_pylon_core, g, 1.75);
        }
        if (matByName.mat_pylon_plaque) {
            setDayEmissive(matByName.mat_pylon_plaque, g, 0.25);
            setNightEmissive(matByName.mat_pylon_plaque, g, 1.25);
        }
    });

    // Primary Foundation: Apron -> Plinth -> Tier 2 Pedestal (all tiers stepped >= 0.45m)
    const apron = markNamedPart(makeMesh(
        'pylon_foundation_apron',
        makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.12 * S, bSeg, smooth),
        matStone
    ));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh(
        'pylon_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, bSeg, smooth)),
        matDark
    ));
    plinth.position.set(0, L.apronH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);

    const tier2 = markNamedPart(makeMesh(
        'pylon_pedestal_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.16 * S, bSeg, smooth, 0.90)),
        matArmor
    ));
    tier2.position.set(0, L.plinthTopY + L.tier2H * 0.5 - 0.03 * S, 0);
    animGroup.add(tier2);

    const tier2Cornice = markNamedPart(makeMesh(
        'pylon_pedestal_cornice',
        makeRoundedBox(L.tier2W * 0.90 + 0.48 * S, 0.36 * S, L.tier2W * 0.90 + 0.48 * S, 0.08 * S, bSeg, smooth),
        matMetal
    ));
    tier2Cornice.position.set(0, L.shaftBaseY - 0.10 * S, 0);
    animGroup.add(tier2Cornice);

    // Front Recessed Maintenance Vestibule (+Z)
    const entryPortal = markNamedPart(makeMesh(
        'pylon_entry_vestibule',
        makeRecessedPanel(2.60 * S, 1.95 * S, 0.72 * S, 0.28 * S, 0.42 * S, 0.06 * S),
        matDark
    ));
    entryPortal.position.set(0, L.plinthTopY + 0.96 * S, L.tier2W * 0.5 + 0.08 * S);
    animGroup.add(entryPortal);

    const entryAwning = makeMesh(
        'pylon_entry_awning',
        makeRoundedBox(3.05 * S, 0.24 * S, 0.96 * S, 0.05 * S, 1, smooth),
        matMetal
    );
    entryAwning.position.set(0, L.plinthTopY + 2.02 * S, L.tier2W * 0.5 + 0.24 * S);
    animGroup.add(entryAwning);

    const matPlaque = makeCanvasDecal('mat_pylon_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 36, 18, h - 72);
        ctx2d.fillRect(w - 54, 36, 18, h - 72);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RELAY SPIRE 01', w * 0.5, h * 0.42, w - 130);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SECTOR GRID · HIGH VOLTAGE', w * 0.5, h * 0.74, w - 130);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('pylon_telemetry_plaque', tier2, matPlaque, [2.75 * S, 0.76 * S], {
        face: '+z', offsetUV: [0, 0.74 * S], surfaceOffset: 0.024 * S, parent: animGroup
    });

    // Rear (-Z) Service Conduit Bay for Back-3/4 Polish
    const rearBay = markNamedPart(makeMesh(
        'pylon_rear_conduit_bay',
        makeRecessedPanel(2.20 * S, 1.75 * S, 0.62 * S, 0.24 * S, 0.34 * S, 0.05 * S, { upAxis: '-z' }),
        matDark
    ));
    rearBay.position.set(0, L.plinthTopY + 0.92 * S, -(L.tier2W * 0.5 + 0.06 * S));
    animGroup.add(rearBay);

    // 4 Corner Buttress Piers & Diagonal Flying-Buttress Struts
    const buttressGeo = makeRoundedBox(0.95 * S, L.tier2H + 0.40 * S, 0.95 * S, 0.12 * S, bSeg, smooth, 0.82);
    const anchorY = L.shaftBaseY + L.shaftH * 0.26;
    const anchorW = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * 0.26);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.tier2W * 0.49);
            const bz = sz * (L.tier2W * 0.49);
            const pier = makeMesh(`pylon_buttress_pier_${tag}`, buttressGeo, matDark);
            pier.position.set(bx, L.plinthTopY + (L.tier2H + 0.40 * S) * 0.5 - 0.04 * S, bz);
            animGroup.add(pier);

            makeStrutBetween(
                `pylon_flying_buttress_${tag}`,
                [bx, L.plinthTopY + L.tier2H + 0.16 * S, bz],
                [sx * (anchorW - 0.08 * S), anchorY, sz * (anchorW - 0.08 * S)],
                [0.28 * S, 0.20 * S],
                matMetal,
                { embed: 0.12 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
        }
    }
    buttressGeo.dispose();

    // Primary Tapered Spire Shaft + Helical Power Conduit Ribbon
    const shaft = markNamedPart(makeMesh(
        'pylon_main_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.18 * S, bSeg, smooth, L.shaftTaper)),
        matArmor
    ));
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.shaftW * 0.55) * (1 - (1 - L.shaftTaper) * t) + 0.06 * S,
        L.shaftBaseY + 1.1 * S,
        L.shaftTopY - 1.1 * S,
        { turns: 1.75, samples: lodSeg(32, 20), thickness: 0.15 * S, width: 0.34 * S, embed: 0.03 * S }
    );
    animGroup.add(markNamedPart(makeMesh('pylon_helical_conduit', ribbonGeo, matMetal)));
    ribbonGeo.dispose();

    // 4 Vertical Armored Conduit Ribs (+Z, -Z, +X, -X)
    const ribGeo = makeRoundedBox(0.36 * S, L.shaftH * 0.88, 0.28 * S, 0.05 * S, 1, smooth, 0.56);
    for (const [ri, rx, rz, ry] of [
        [1, 0, L.shaftW * 0.41, 0],
        [2, 0, -L.shaftW * 0.41, Math.PI],
        [3, L.shaftW * 0.41, 0, Math.PI * 0.5],
        [4, -L.shaftW * 0.41, 0, -Math.PI * 0.5]
    ]) {
        const rib = makeMesh(`pylon_shaft_rib_${ri}`, ribGeo, matDark);
        rib.position.set(rx, L.shaftBaseY + L.shaftH * 0.46, rz);
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Structural Knob: Tiered Emitter Collars & 4-Way Cooling Fin Arrays (tierSegments = 3..5)
    const ringGeo = makeRoundedBox(1, 0.36 * S, 1, 0.08 * S, 1, smooth);
    const finGeo = makeRoundedBox(0.20 * S, 1.15 * S, 0.72 * S, 0.04 * S, 1, smooth, 0.72);
    for (let ti = 1; ti <= L.tierSegments; ti++) {
        const t = ti / (L.tierSegments + 1);
        const yTier = L.shaftBaseY + L.shaftH * t;
        const wAtT = L.shaftW * (1 - (1 - L.shaftTaper) * t);
        const collarW = wAtT + 0.52 * S;

        const collar = makeMesh(`pylon_emitter_collar_${ti}`, ringGeo, matMetal);
        collar.scale.set(collarW, 1, collarW);
        collar.position.set(0, yTier, 0);
        animGroup.add(collar);

        for (let fi = 0; fi < 4; fi++) {
            const ang = fi * Math.PI * 0.5 + Math.PI * 0.25;
            const rFin = collarW * 0.54;
            const fin = makeMesh(`pylon_cooling_fin_${ti}_${fi + 1}`, finGeo, matDark);
            fin.position.set(Math.sin(ang) * rFin, yTier + 0.14 * S, Math.cos(ang) * rFin);
            fin.rotation.y = ang;
            animGroup.add(fin);
        }
    }
    ringGeo.dispose();
    finGeo.dispose();

    // Localized Emissive Status Slits (<= 10% accent rule)
    const slitGeo = makeRoundedBox(0.38 * S, 0.92 * S, 0.14 * S, 0.04 * S, 1, smooth);
    for (let si = 0; si < 4; si++) {
        const t = 0.18 + si * 0.20;
        const sy = L.shaftBaseY + L.shaftH * t;
        const sd = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * t) + 0.06 * S;
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`pylon_status_slit_${si + 1}_${sz > 0 ? 'f' : 'b'}`, slitGeo, matGlow, false);
            slit.position.set(0, sy, sz * sd);
            animGroup.add(slit);
        }
    }
    slitGeo.dispose();

    // Upper Containment Crown & Spinning Energy Core (`core_pivot`)
    const crownBaseW = L.shaftW * L.shaftTaper + 0.65 * S;
    const crownBase = markNamedPart(makeMesh(
        'pylon_crown_base_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(crownBaseW, 0.64 * S, crownBaseW, 0.10 * S, bSeg, smooth)),
        matDark
    ));
    crownBase.position.set(0, L.shaftTopY + 0.12 * S, 0);
    animGroup.add(crownBase);

    const crownTop = markNamedPart(makeMesh(
        'pylon_crown_cap_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(crownBaseW * 0.76, 0.56 * S, crownBaseW * 0.76, 0.09 * S, bSeg, smooth)),
        matMetal
    ));
    crownTop.position.set(0, L.apexBaseY, 0);
    animGroup.add(crownTop);

    const prongTipGeo = makeRoundedBox(0.32 * S, 0.85 * S, 0.32 * S, 0.06 * S, 1, smooth, 0.62);
    for (let pi = 0; pi < 4; pi++) {
        const ang = pi * Math.PI * 0.5 + Math.PI * 0.25;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);
        const rBot = crownBaseW * 0.44;
        const rMid = crownBaseW * 0.66;
        const rTop = crownBaseW * 0.34;
        makeStrutBetween(
            `pylon_crown_prong_lo_${pi + 1}`,
            [sn * rBot, L.shaftTopY + 0.20 * S, cs * rBot],
            [sn * rMid, L.coreY, cs * rMid],
            [0.20 * S, 0.16 * S],
            matMetal,
            { embed: 0.08 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
        );
        makeStrutBetween(
            `pylon_crown_prong_hi_${pi + 1}`,
            [sn * rMid, L.coreY, cs * rMid],
            [sn * rTop, L.apexBaseY, cs * rTop],
            [0.16 * S, 0.13 * S],
            matMetal,
            { embed: 0.08 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
        );
        const tip = makeMesh(`pylon_crown_prong_node_${pi + 1}`, prongTipGeo, matDark);
        tip.position.set(sn * rMid, L.coreY, cs * rMid);
        tip.rotation.y = ang;
        animGroup.add(tip);
    }
    prongTipGeo.dispose();

    // Central emitter pins bridging core_pivot cleanly to crown base & cap
    const pinGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.22 * S, 0.55 * S], [0.08 * S, 1.05 * S], [0, 1.05 * S]
    ], lodSeg(10, 8));
    const lowerPin = makeMesh('pylon_core_emitter_lo', pinGeo, matDark);
    lowerPin.position.set(0, L.shaftTopY + 0.36 * S, 0);
    const upperPin = makeMesh('pylon_core_emitter_hi', pinGeo, matDark);
    upperPin.position.set(0, L.apexBaseY - 0.18 * S, 0);
    upperPin.rotation.z = Math.PI;
    animGroup.add(lowerPin, upperPin);
    pinGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.65 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.86, 1.65, 0.86);
    const coreCrystal = markNamedPart(makeMesh('pylon_energy_crystal', coreGeo, matGlow, false));
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const gimbalGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.09 * S, lodSeg(8, 6), lodSeg(18, 12));
    const gimbalRing = markNamedPart(makeMesh('pylon_core_gimbal_ring', gimbalGeo, matMetal));
    gimbalRing.rotation.x = Math.PI * 0.5;
    corePivot.add(gimbalRing);
    gimbalGeo.dispose();

    // Apex Relay Needle & Aviation Beacon
    const apexGeo = makeLatheProfile([
        [0, 0], [0.72 * S, 0], [0.44 * S, L.apexH * 0.36],
        [0.16 * S, L.apexH * 0.84], [0.08 * S, L.apexH], [0, L.apexH]
    ], lodSeg(12, 8));
    const apexSpire = markNamedPart(makeMesh('pylon_apex_needle', apexGeo, matMetal));
    apexSpire.position.set(0, L.apexBaseY + 0.16 * S, 0);
    animGroup.add(apexSpire);
    apexGeo.dispose();

    const beacon = markNamedPart(makeMesh(
        'pylon_aviation_beacon',
        new THREE.SphereGeometry(L.rBeacon, lodSeg(10, 8), lodSeg(8, 6)),
        matGlow,
        false
    ));
    beacon.position.set(0, L.apexBaseY + L.apexH + 0.24 * S, 0);
    animGroup.add(beacon);

    // Hero Asymmetry: Side Telemetry Mast & Relay Dish (+X, -Z flank)
    const mastX = L.tier2W * 0.52 + 0.52 * S;
    const mastZ = -L.tier2W * 0.22;
    const mastBotY = L.plinthTopY - 0.04 * S;
    const mastTopY = L.shaftBaseY + L.shaftH * 0.42;

    const mastPedestal = makeMesh(
        'pylon_telemetry_pedestal',
        makeRoundedBox(1.15 * S, 1.20 * S, 1.15 * S, 0.10 * S, 1, smooth),
        matDark
    );
    mastPedestal.position.set(mastX, mastBotY + 0.60 * S, mastZ);
    animGroup.add(mastPedestal);

    makeStrutBetween(
        'pylon_telemetry_mast',
        [mastX, mastBotY + 1.05 * S, mastZ],
        [mastX, mastTopY, mastZ],
        [0.18 * S, 0.11 * S],
        matMetal,
        { embed: 0.10 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
    makeStrutBetween(
        'pylon_telemetry_tie_lo',
        [mastX, L.shaftBaseY + 1.8 * S, mastZ],
        [L.shaftW * 0.44, L.shaftBaseY + 1.8 * S, mastZ],
        0.10 * S,
        matDark,
        { embed: 0.12 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
        'pylon_telemetry_tie_hi',
        [mastX, mastTopY - 1.2 * S, mastZ],
        [L.shaftW * 0.36, mastTopY - 1.2 * S, mastZ],
        0.09 * S,
        matDark,
        { embed: 0.12 * S, radialSeg: 6, parent: animGroup }
    );

    const dishGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.02 * S], [L.rDish * 0.65, 0.14 * S],
        [L.rDish, 0.36 * S], [L.rDish * 0.94, 0.42 * S], [0.16 * S, 0.10 * S], [0, 0.08 * S]
    ], lodSeg(14, 10));
    const dish = markNamedPart(makeMesh('pylon_telemetry_dish', dishGeo, matArmor));
    dish.position.set(mastX + 0.24 * S, mastTopY - 0.15 * S, mastZ);
    dish.rotation.set(0.18, 0.35, -Math.PI * 0.42);
    animGroup.add(dish);
    dishGeo.dispose();

    // Structural Knob: Optional Perimeter Floodlight Bollards (placeOnPlinth)
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.56 * S, 0.92 * S, 0.56 * S, 0.08 * S, 1, smooth);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`pylon_floodlight_${tag}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.05 * S });
            animGroup.add(post);

            const lens = makeMesh(`pylon_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // Standard Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.tier2W * 0.5 + 0.65 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.apexBaseY + L.apexH + 0.58 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });
    addSocket('relay_port', animGroup, [0, L.plinthTopY + 0.92 * S, -(L.tier2W * 0.5 + 0.42 * S)], [0, Math.PI, 0], {
        accepts: ['pipe_port', 'vfx_status']
    });

    // Analytical Architecture Colliders (Stepped Base + Tower Shaft)
    addCollider({
        name: 'col_pylon_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.apronH + L.plinthH + L.tier2H) * 0.5, 0],
        halfExtents: [L.apronW * 0.5, (L.apronH + L.plinthH + L.tier2H) * 0.5, L.apronW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pylon_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.shaftBaseY + (L.shaftH + L.crownH + L.apexH) * 0.5, 0],
        halfExtents: [L.shaftW * 0.58, (L.shaftH + L.crownH + L.apexH) * 0.5, L.shaftW * 0.58],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}