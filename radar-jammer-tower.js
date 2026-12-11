// Asset: radar_jammer_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Armored octagonal RTS electronic-warfare tower with recessed front telemetry hatch,
// low-profile side generator, 360-deg slew-ring turret, pulsing ECM core, and parabolic/phased emitter.

export const meta = {
    id: 'radar_jammer_tower',
    name: 'Radar Jammer Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'electronic_warfare', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['radar', 'jammer', 'tower', 'rts', 'military', 'turret', 'comms', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'arctic_slate', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.6, step: 0.3 },
        emitterStyle: { type: 'select', group: 'structure', default: 'parabolic_dish', options: ['parabolic_dish', 'phased_array'] },
        hasSideGenerator: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive Dish', values: { colorway: 'tactical_olive', accentColor: '', towerHeight: 4.6, emitterStyle: 'parabolic_dish', hasSideGenerator: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desert Outpost', values: { colorway: 'desert_sand', accentColor: '', towerHeight: 3.8, emitterStyle: 'parabolic_dish', hasSideGenerator: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Arctic Spire', values: { colorway: 'arctic_slate', accentColor: '', towerHeight: 5.6, emitterStyle: 'parabolic_dish', hasSideGenerator: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night ECM Array Active', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', towerHeight: 4.9, emitterStyle: 'phased_array', hasSideGenerator: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Phased Array', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', towerHeight: 4.6, emitterStyle: 'phased_array', hasSideGenerator: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_command_bunker', 'aa_missile_turret', 'field_power_generator', 'comms_relay_outpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'arctic_slate', 'desert_sand'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.6, 4.6);
    const emitterStyle = pick(options.emitterStyle, ['parabolic_dish', 'phased_array'], 'parabolic_dish');
    const hasSideGenerator = options.hasSideGenerator !== undefined ? Boolean(options.hasSideGenerator) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, emitterStyle, hasSideGenerator, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { armor: '#4E5D47', trim: '#32383F', concrete: '#757D86', metal: '#B8C4D0', glow: '#00E5FF' },
        arctic_slate: { armor: '#7C8C9C', trim: '#2E3642', concrete: '#8A929C', metal: '#CFD9E3', glow: '#00E5FF' },
        desert_sand: { armor: '#C2A87E', trim: '#463E36', concrete: '#8C8478', metal: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.30 * S;
    const collarH = 0.34 * S;
    const headAlloc = 1.48 * S;
    const shaftH = Math.max(1.85 * S, (towerHeight * S) - plinthH - collarH - headAlloc);
    const shaftBotY = plinthH + collarH - 0.04 * S;
    const shaftTopY = shaftBotY + shaftH;
    const deckH = 0.22 * S;
    const deckTopY = shaftTopY + deckH - 0.04 * S;
    const slewH = 0.34 * S;
    const yawPivotY = deckTopY + slewH - 0.02 * S;

    const L = strictLayout({
        S,
        rPlinth: 1.62 * S,
        rPlinthTop: 1.46 * S,
        plinthH,
        rCollar: 1.06 * S,
        collarH,
        shaftW: 1.32 * S,
        shaftD: 1.32 * S,
        shaftH,
        shaftTaper: 0.78,
        shaftBotY,
        shaftTopY,
        rDeck: 1.24 * S,
        deckH,
        deckTopY,
        rSlew: 0.68 * S,
        slewH,
        yawPivotY,
        rDish: 0.84 * S,
        rCore: 0.16 * S,
        muzzleZ: emitterStyle === 'parabolic_dish' ? 0.78 * S : 0.46 * S
    });

    const matConcrete = makeMat('mat_jammer_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_jammer_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorRotary = makeMat('mat_jammer_armor_rotary', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.16, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_jammer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.68
    });
    const matTrimRotary = makeMat('mat_jammer_trim_rotary', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.38, hdrMetalness: 0.70, aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_jammer_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_jammer_ecm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.4, pulseAmpRange: [0.75, 1.25] });

    const matBeacon = makeMat('mat_jammer_beacon', 'emissive_core', {
        color: '#FF3B6B', roughness: 0.12, metalness: 0.08,
        emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jammer_concrete) matByName.mat_jammer_concrete.color.set(p.concrete);
        if (matByName.mat_jammer_armor) matByName.mat_jammer_armor.color.set(p.armor);
        if (matByName.mat_jammer_armor_rotary) matByName.mat_jammer_armor_rotary.color.set(p.armor);
        if (matByName.mat_jammer_trim) matByName.mat_jammer_trim.color.set(p.trim);
        if (matByName.mat_jammer_trim_rotary) matByName.mat_jammer_trim_rotary.color.set(p.trim);
        if (matByName.mat_jammer_metal) matByName.mat_jammer_metal.color.set(p.metal);
        if (matByName.mat_jammer_ecm_glow) {
            matByName.mat_jammer_ecm_glow.color.set(g);
            setDayEmissive(matByName.mat_jammer_ecm_glow, g, 0.35);
            setNightEmissive(matByName.mat_jammer_ecm_glow, g, 1.65);
        }
    });

    // ---- 1. Octagonal Foundation Plinth & Blast Collar ----
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.65],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 8);
    const plinth = markNamedPart(makeMesh('jammer_concrete_plinth', plinthGeo, matConcrete));
    plinth.rotation.y = Math.PI / 8;
    animGroup.add(plinth);
    plinthGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar, 0],
        [L.rCollar, L.collarH * 0.65],
        [L.rCollar * 0.90, L.collarH],
        [0, L.collarH]
    ], 8);
    const blastCollar = markNamedPart(makeMesh('jammer_blast_collar', collarGeo, matTrim));
    blastCollar.position.set(0, L.plinthH - 0.02 * S, 0);
    blastCollar.rotation.y = Math.PI / 8;
    animGroup.add(blastCollar);
    collarGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.025 * S, 2, 2.5));
    const boltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.6);
    for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const px = sx * 0.84 * S;
        const pz = sz * 0.84 * S;
        const pad = makeMesh(`jammer_anchor_pad_${ci}`, padGeo, matTrim);
        pad.position.set(px, L.plinthH + 0.05 * S, pz);
        const bolt = makeMesh(`jammer_anchor_bolt_${ci}`, boltGeo, matMetal);
        bolt.position.set(px + sx * 0.06 * S, L.plinthH + 0.125 * S, pz + sz * 0.06 * S);
        animGroup.add(pad, bolt);
    }
    padGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Tapered Armored Tower Shaft & Corner Buttresses ----
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.45, L.shaftTaper));
    const shaftMesh = markNamedPart(makeMesh('jammer_tower_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressTopY = L.shaftBotY + L.shaftH * 0.58;
    const buttressTopHalf = L.shaftW * 0.44 * (1 - (1 - L.shaftTaper) * 0.58);
    for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        makeStrutBetween(
            `jammer_buttress_${bi}`,
            [sx * 0.84 * S, L.plinthH + 0.08 * S, sz * 0.84 * S],
            [sx * buttressTopHalf, buttressTopY, sz * buttressTopHalf],
            [0.095 * S, 0.072 * S],
            matTrim,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }

    const midFrac = 0.62;
    const midY = L.shaftBotY + L.shaftH * midFrac;
    const midScale = 1 - (1 - L.shaftTaper) * midFrac;
    const midCollar = markNamedPart(makeMesh(
        'jammer_mid_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * midScale + 0.14 * S, 0.20 * S, L.shaftD * midScale + 0.14 * S, 0.03 * S, 2, 2.5)),
        matTrim
    ));
    midCollar.position.set(0, midY, 0);
    animGroup.add(midCollar);

    // Back-3/4 cooling fins (-Z face of shaft)
    const finGeo = makeRoundedBox(0.66 * S, 0.045 * S, 0.12 * S, 0.010 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fy = L.shaftBotY + L.shaftH * (0.24 + f * 0.11);
        const fScale = 1 - (1 - L.shaftTaper) * ((fy - L.shaftBotY) / L.shaftH);
        const fin = makeMesh(`jammer_rear_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, fy, -(L.shaftD * 0.5 * fScale + 0.02 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- 3. Recessed Front Maintenance Hatch & Telemetry Decal (+Z) ----
    const hatchH = 0.92 * S;
    const hatchW = 0.72 * S;
    const hatchD = 0.22 * S;
    const hatchRecess = 0.11 * S;
    const hatchBotY = L.shaftBotY + 0.16 * S;
    const hatchCenterY = hatchBotY + hatchH * 0.5;
    const zWallAtHatchBot = L.shaftD * 0.5 * (1 - (1 - L.shaftTaper) * ((hatchBotY - L.shaftBotY) / L.shaftH));
    const hatchCenterZ = zWallAtHatchBot + 0.03 * S;

    const hatchFrame = markNamedPart(makeMesh(
        'jammer_service_hatch',
        makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, hatchRecess, 0.018 * S),
        matTrim
    ));
    hatchFrame.position.set(0, hatchCenterY, hatchCenterZ);
    animGroup.add(hatchFrame);

    const hatchHandle = makeMesh('jammer_hatch_handle', makeRoundedBox(0.05 * S, 0.22 * S, 0.05 * S, 0.01 * S, 1, 2.6), matMetal);
    hatchHandle.position.set(hatchW * 0.36, hatchCenterY, hatchCenterZ + hatchD * 0.5 + 0.02 * S);
    animGroup.add(hatchHandle);

    const matHatchDecal = makeCanvasDecal('mat_jammer_hatch_screen', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#121820', primaryColor: glowHex, accentColor: '#FF9E2C' });
        ctx2d.fillStyle = '#0D131A';
        ctx2d.fillRect(w * 0.10, h * 0.14, w * 0.80, h * 0.22);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.10, h * 0.14, w * 0.80, h * 0.22);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ECM-09 ACTIVE', w * 0.5, h * 0.28, w * 0.72);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(w * 0.12, h * 0.76, w * 0.76, h * 0.10);
        ctx2d.fillStyle = '#121820';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('RF HAZARD ZONE', w * 0.5, h * 0.835, w * 0.70);
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('jammer_hatch_decal', hatchFrame, matHatchDecal, [hatchW * 0.68, hatchH * 0.70], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // ---- 4. Upper Service Deck & Low-Profile Parapet (Below Yaw Sweep) ----
    const deckGeo = makeLatheProfile([
        [0, 0],
        [L.rDeck * 0.82, 0],
        [L.rDeck, L.deckH * 0.55],
        [L.rDeck, L.deckH],
        [0, L.deckH]
    ], 8);
    const serviceDeck = markNamedPart(makeMesh('jammer_service_deck', deckGeo, matTrim));
    serviceDeck.position.set(0, L.shaftTopY - 0.04 * S, 0);
    serviceDeck.rotation.y = Math.PI / 8;
    animGroup.add(serviceDeck);
    deckGeo.dispose();

    const shaftTopHalf = L.shaftW * 0.44 * L.shaftTaper;
    for (const [gi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        makeStrutBetween(
            `jammer_deck_gusset_${gi}`,
            [sx * shaftTopHalf, L.shaftTopY - 0.48 * S, sz * shaftTopHalf],
            [sx * (L.rDeck * 0.64), L.shaftTopY + 0.04 * S, sz * (L.rDeck * 0.64)],
            0.055 * S,
            matTrim,
            { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
        );
    }

    const parapetGeo = makeRoundedBox(0.76 * S, 0.16 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    const parapetY = L.deckTopY + 0.07 * S;
    const parapetR = L.rDeck * 0.84;
    for (const [pi, px, pz, ry] of [
        [1, 0, parapetR, 0],
        [2, 0, -parapetR, Math.PI],
        [3, parapetR, 0, Math.PI * 0.5],
        [4, -parapetR, 0, -Math.PI * 0.5]
    ]) {
        const para = makeMesh(`jammer_deck_parapet_${pi}`, parapetGeo, matArmor);
        para.position.set(px, parapetY, pz);
        para.rotation.y = ry;
        animGroup.add(para);
    }
    parapetGeo.dispose();

    // ---- 5. Asymmetric Low-Profile Side Generator & Conduit (Clamped Inside Plinth, Below Yaw Sweep) ----
    if (hasSideGenerator) {
        const genX = 0.88 * S;
        const genZ = 0.08 * S;
        const genH = 0.58 * S;
        const genBox = markNamedPart(makeMesh('jammer_aux_generator', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, genH, 0.56 * S, 0.04 * S, 2, 2.5)), matArmor));
        genBox.position.set(genX, L.plinthH + genH * 0.5 - 0.015 * S, genZ);
        animGroup.add(genBox);

        const exhaustGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.24 * S], [0.095 * S, 0.28 * S], [0, 0.28 * S]], 10);
        const exhaust = makeMesh('jammer_gen_exhaust', exhaustGeo, matTrim);
        exhaust.position.set(genX + 0.08 * S, L.plinthH + genH - 0.03 * S, genZ - 0.14 * S);
        animGroup.add(exhaust);
        exhaustGeo.dispose();

        const genStrip = makeMesh('jammer_gen_status_led', makeRoundedBox(0.04 * S, 0.06 * S, 0.26 * S, 0.008 * S, 1, 2.5), matGlow, false);
        genStrip.position.set(genX + 0.22 * S, L.plinthH + genH * 0.68, genZ);
        animGroup.add(genStrip);

        const conduitGeo = makeTaperedTube([
            [genX - 0.18 * S, L.plinthH + genH * 0.72, genZ],
            [genX - 0.30 * S, L.plinthH + genH * 0.86, genZ],
            [L.shaftW * 0.44, L.shaftBotY + 0.42 * S, genZ]
        ], 0.045 * S, 10, 8);
        animGroup.add(makeMesh('jammer_power_conduit', conduitGeo, matTrim));
        conduitGeo.dispose();

        const whipH = Math.min(0.95 * S, L.yawPivotY - (L.plinthH + genH) - 0.45 * S);
        const whipGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.018 * S, whipH], [0, whipH]], 8);
        const whip = makeMesh('jammer_aux_whip', whipGeo, matMetal);
        whip.position.set(genX + 0.12 * S, L.plinthH + genH - 0.02 * S, genZ + 0.16 * S);
        animGroup.add(whip);
        whipGeo.dispose();
    }

    // ---- 6. Slew-Ring Pedestal & 360-Deg Rotary Turret Head ----
    const slewGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 1.12, 0],
        [L.rSlew * 1.12, L.slewH * 0.35],
        [L.rSlew, L.slewH * 0.45],
        [L.rSlew, L.slewH * 0.85],
        [L.rSlew * 0.92, L.slewH],
        [0, L.slewH]
    ], 16);
    const slewRing = markNamedPart(makeMesh('jammer_slew_ring', slewGeo, matMetal));
    slewRing.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turretBase = markNamedPart(makeMesh(
        'jammer_turret_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.54 * S, 1.02 * S, 0.07 * S, 2, 2.5)),
        matArmorRotary
    ));
    turretBase.position.set(0, 0.27 * S, -0.06 * S);
    turretYawPivot.add(turretBase);

    const cheekPts = [[-0.42 * S, 0], [0.36 * S, 0], [0.22 * S, 0.46 * S], [-0.34 * S, 0.46 * S]];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.10 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`jammer_turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrimRotary);
        cheek.position.set(sgn * 0.48 * S, 0.08 * S, -0.04 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    // Rear counterweight capacitor pack + cooling ribs (back_34 detail)
    const capPack = makeMesh('jammer_rear_capacitor', makeRoundedBox(0.72 * S, 0.40 * S, 0.34 * S, 0.04 * S, 2, 2.5), matTrimRotary);
    capPack.position.set(0, 0.28 * S, -0.64 * S);
    turretYawPivot.add(capPack);

    const rearRibGeo = makeRoundedBox(0.58 * S, 0.038 * S, 0.07 * S, 0.008 * S, 1, 2.6);
    for (let r = 0; r < 3; r++) {
        const rib = makeMesh(`jammer_cap_rib_${r + 1}`, rearRibGeo, matMetal);
        rib.position.set(0, 0.18 * S + r * 0.10 * S, -0.81 * S);
        turretYawPivot.add(rib);
    }
    rearRibGeo.dispose();

    // Circular frequency dial on left side of turret (+X)
    const dialBaseGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0.125 * S, 0.05 * S], [0, 0.05 * S]], 16);
    dialBaseGeo.rotateZ(-Math.PI * 0.5);
    const dialBezel = makeMesh('jammer_freq_dial_bezel', dialBaseGeo, matMetal);
    dialBezel.position.set(0.51 * S, 0.30 * S, -0.14 * S);
    turretYawPivot.add(dialBezel);
    dialBaseGeo.dispose();

    const matDial = makeCanvasDecal('mat_jammer_freq_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('jammer_freq_dial_face', dialBezel, matDial, [0.22 * S, 0.22 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    // Top aviation warning strobe beacon
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.14 * S], [0.065 * S, 0.18 * S], [0, 0.18 * S]], 10);
    const beaconBase = makeMesh('jammer_beacon_mast', beaconBaseGeo, matTrimRotary);
    beaconBase.position.set(-0.24 * S, 0.52 * S, -0.30 * S);
    const beaconDome = makeMesh('jammer_warning_strobe', new THREE.SphereGeometry(0.075 * S, 10, 8), matBeacon, false);
    beaconDome.position.set(-0.24 * S, 0.74 * S, -0.30 * S);
    turretYawPivot.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // ---- 7. Pulsing ECM Energy Core (`core_pivot`) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, 0.62 * S, -0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.10 * S],
        [L.rCore * 0.85, -0.06 * S],
        [L.rCore, 0.08 * S],
        [L.rCore * 0.65, 0.26 * S],
        [0, 0.34 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('jammer_ecm_core', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const coilRingGeo = new THREE.TorusGeometry(L.rCore * 1.28, 0.026 * S, 8, 16);
    coilRingGeo.rotateX(Math.PI * 0.5);
    for (let k = 0; k < 2; k++) {
        const ring = makeMesh(`jammer_core_coil_${k + 1}`, coilRingGeo, matMetal);
        ring.position.set(0, 0.04 * S + k * 0.14 * S, 0);
        corePivot.add(ring);
    }
    coilRingGeo.dispose();

    // ---- 8. Pitch-Articulated Jammer Emitter Array (`barrel_pitch_pivot`) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, 0.44 * S, 0.44 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 14] }
    }));

    const yokeHub = makeMesh('jammer_pitch_yoke', makeRoundedBox(0.46 * S, 0.24 * S, 0.24 * S, 0.03 * S, 2, 2.5), matTrimRotary);
    barrelPitchPivot.add(yokeHub);

    if (emitterStyle === 'parabolic_dish') {
        const dishPts = [
            [0, -0.06 * S],
            [L.rDish * 0.35, -0.04 * S],
            [L.rDish * 0.72, 0.06 * S],
            [L.rDish, 0.22 * S],
            [L.rDish * 0.96, 0.26 * S],
            [L.rDish * 0.68, 0.12 * S],
            [L.rDish * 0.32, 0.02 * S],
            [0, 0.01 * S]
        ];
        const dishGeo = makeLatheProfile(dishPts, 20);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('jammer_parabolic_dish', dishGeo, matArmorRotary));
        dishMesh.position.set(0, 0.08 * S, 0.10 * S);
        barrelPitchPivot.add(dishMesh);
        dishGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(L.rDish * 0.98, 0.032 * S, 8, 20);
        const dishRim = makeMesh('jammer_dish_rim', rimGeo, matTrimRotary);
        dishRim.position.set(0, 0.08 * S, 0.34 * S);
        barrelPitchPivot.add(dishRim);
        rimGeo.dispose();

        const feedGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.12 * S, 0.10 * S], [0.08 * S, 0.24 * S], [0, 0.26 * S]
        ], 12);
        feedGeo.rotateX(Math.PI * 0.5);
        const feedHorn = markNamedPart(makeMesh('jammer_feedhorn', feedGeo, matMetal));
        feedHorn.position.set(0, 0.08 * S, 0.52 * S);
        barrelPitchPivot.add(feedHorn);
        feedGeo.dispose();

        const feedTip = makeMesh('jammer_feedhorn_emitter', new THREE.SphereGeometry(0.075 * S, 10, 8), matGlow, false);
        feedTip.position.set(0, 0.08 * S, 0.78 * S);
        barrelPitchPivot.add(feedTip);

        for (const [si, sx, sy] of [[1, 0, 1], [2, 0, -1], [3, 1, 0], [4, -1, 0]]) {
            makeStrutBetween(
                `jammer_dish_strut_${si}`,
                [sx * L.rDish * 0.84, 0.08 * S + sy * L.rDish * 0.84, 0.30 * S],
                [sx * 0.05 * S, 0.08 * S + sy * 0.05 * S, 0.62 * S],
                0.024 * S,
                matMetal,
                { parent: barrelPitchPivot, embed: 0.025 * S, radialSeg: 6 }
            );
        }

        const dipoleGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.03 * S, 0.44 * S], [0, 0.46 * S]], 8);
        dipoleGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const dipole = makeMesh(`jammer_side_dipole_${sgn > 0 ? 'l' : 'r'}`, dipoleGeo, matMetal);
            dipole.position.set(sgn * (L.rDish + 0.06 * S), 0.08 * S, 0.14 * S);
            barrelPitchPivot.add(dipole);
        }
        dipoleGeo.dispose();
    } else {
        const panelMesh = markNamedPart(makeMesh(
            'jammer_phased_panel',
            makeRecessedPanel(1.52 * S, 0.96 * S, 0.24 * S, 0.10 * S, 0.10 * S, 0.025 * S),
            matArmorRotary
        ));
        panelMesh.position.set(0, 0.12 * S, 0.16 * S);
        barrelPitchPivot.add(panelMesh);

        const visorHood = makeMesh('jammer_array_hood', makeRoundedBox(1.58 * S, 0.09 * S, 0.30 * S, 0.02 * S, 1, 2.5), matTrimRotary);
        visorHood.position.set(0, 0.60 * S, 0.24 * S);
        visorHood.rotation.x = 0.14;
        barrelPitchPivot.add(visorHood);

        const cellGeo = makeRoundedBox(0.36 * S, 0.28 * S, 0.08 * S, 0.02 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (let row = 0; row < 2; row++) {
            for (let col = -1; col <= 1; col++) {
                const cx = col * 0.44 * S;
                const cy = -0.06 * S + row * 0.36 * S;
                const cell = makeMesh(`jammer_array_cell_${row}_${col + 1}`, cellGeo, matTrimRotary);
                cell.position.set(cx, cy, 0.22 * S);
                const lens = makeMesh(`jammer_array_lens_${row}_${col + 1}`, lensGeo, matGlow, false);
                lens.position.set(cx, cy, 0.26 * S);
                barrelPitchPivot.add(cell, lens);
            }
        }
        cellGeo.dispose();
        lensGeo.dispose();

        const pylonGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.08 * S, 0.16 * S], [0.05 * S, 0.38 * S], [0, 0.42 * S]], 10);
        pylonGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const pylon = makeMesh(`jammer_array_pylon_${sgn > 0 ? 'l' : 'r'}`, pylonGeo, matMetal);
            pylon.position.set(sgn * 0.84 * S, 0.12 * S, 0.12 * S);
            barrelPitchPivot.add(pylon);
        }
        pylonGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, 0.96 * S, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0.08 * S, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.shaftW * 0.54, L.shaftBotY + 0.45 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, blastCollar, shaftMesh, serviceDeck], { name: 'col_jammer_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_jammer_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}