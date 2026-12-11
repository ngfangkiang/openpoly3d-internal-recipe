// Asset: rts_missile_silo_bunker | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified RTS Missile Silo Bunker with sliding blast doors, recessed launch shaft, tactical control wing, and rotating radar mast.

export const meta = {
    id: 'rts_missile_silo_bunker',
    name: 'Missile Silo Bunker',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_hatch', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['bunker', 'missile_silo', 'military', 'rts_base', 'fortification', 'concrete', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_concrete', options: ['olive_concrete', 'arctic_slate', 'desert_fortress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hatchOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasRadarAndFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Command Silo', values: { colorway: 'olive_concrete', accentColor: '', footprintWidth: 4.8, hatchOpen: 0.35, hasRadarAndFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Outpost Bunker', values: { colorway: 'desert_fortress', accentColor: '', footprintWidth: 4.2, hatchOpen: 0.0, hasRadarAndFloodlights: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Strategic Silo', values: { colorway: 'olive_concrete', accentColor: '', footprintWidth: 5.4, hatchOpen: 0.75, hasRadarAndFloodlights: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Launch Alert', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', footprintWidth: 4.8, hatchOpen: 0.85, hasRadarAndFloodlights: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Arctic Shaft', values: { colorway: 'arctic_slate', accentColor: '#00E5FF', footprintWidth: 5.1, hatchOpen: 1.0, hasRadarAndFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_radar_relay_tower', 'rts_anti_air_turret', 'rts_armored_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, placeOnPlinth,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_concrete', 'arctic_slate', 'desert_fortress'], 'olive_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hatchOpen = clamp(options.hatchOpen, 0.0, 1.0, 0.35);
    const hasRadarAndFloodlights = options.hasRadarAndFloodlights !== undefined ? Boolean(options.hasRadarAndFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hatchOpen, hasRadarAndFloodlights, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_concrete: { concrete: '#7D848B', armor: '#4F5D4B', trim: '#383E46', steel: '#A8B4C0', hazard: '#E0A82E', glass: '#6FB8D8', glow: '#FF9E2C', missile: '#D9DFD6', warhead: '#C93B4B' },
        arctic_slate: { concrete: '#A8B4BE', armor: '#485A6E', trim: '#2E3642', steel: '#BCC8D4', hazard: '#E59A28', glass: '#8FD3F4', glow: '#00E5FF', missile: '#E6EEF5', warhead: '#2F6FD6' },
        desert_fortress: { concrete: '#B5A287', armor: '#7E6B52', trim: '#463C32', steel: '#9CA4AC', hazard: '#DF9B2A', glass: '#7CC0D8', glow: '#FF9E2C', missile: '#E4D8C4', warhead: '#B84232' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.05) * S,
        plinthH: 0.28 * S,
        plinthD: (footprintWidth + 0.95) * S,
        coreW: footprintWidth * S,
        coreH: 1.55 * S,
        coreD: (footprintWidth - 0.15) * S,
        deckY: (0.28 + 1.55 - 0.03) * S,
        rSiloOuter: 1.38 * S,
        rSiloInner: 1.02 * S,
        collarH: 0.34 * S,
        doorLeafW: 1.18 * S,
        doorLeafH: 0.22 * S,
        doorLeafD: 2.28 * S,
        doorSlideMax: 0.92 * S,
        wingW: 1.48 * S,
        wingH: 1.28 * S,
        wingD: 1.85 * S,
        rMissile: 0.42 * S,
        rDish: 0.52 * S,
        hasRadarAndFloodlights: hasRadarAndFloodlights ? 1 : 0,
        hatchOpen
    });

    const matConcrete = makeMat('mat_silo_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_silo_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.16,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_silo_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.12,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_silo_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_silo_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.08
    });
    const matMissile = makeMat('mat_silo_missile', 'primary_surface', {
        color: pal.missile, roughness: 0.38, metalness: 0.18
    });
    const matWarhead = makeMat('mat_silo_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.36, metalness: 0.14
    });
    const matGlass = makeMat('mat_silo_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_silo_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silo_concrete) matByName.mat_silo_concrete.color.set(p.concrete);
        if (matByName.mat_silo_armor) matByName.mat_silo_armor.color.set(p.armor);
        if (matByName.mat_silo_trim) matByName.mat_silo_trim.color.set(p.trim);
        if (matByName.mat_silo_steel) matByName.mat_silo_steel.color.set(p.steel);
        if (matByName.mat_silo_hazard) matByName.mat_silo_hazard.color.set(p.hazard);
        if (matByName.mat_silo_missile) matByName.mat_silo_missile.color.set(p.missile);
        if (matByName.mat_silo_warhead) matByName.mat_silo_warhead.color.set(p.warhead);
        if (matByName.mat_silo_glass) matByName.mat_silo_glass.color.set(p.glass);
        if (matByName.mat_silo_beacon) {
            matByName.mat_silo_beacon.color.set(g);
            setDayEmissive(matByName.mat_silo_beacon, g, 0.28);
            setNightEmissive(matByName.mat_silo_beacon, g, 1.55);
        }
    });

    // 1. Foundation Plinth & Stepped Apron
    const plinth = markNamedPart(makeMesh('silo_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = makeMesh('silo_plinth_apron', makeRoundedBox(L.coreW + 0.42 * S, 0.14 * S, L.coreD + 0.42 * S, 0.06 * S, 2, 2.5), matConcrete);
    apron.position.set(0, L.plinthH + 0.05 * S, 0);
    animGroup.add(apron);

    // 2. Main Battered Armored Concrete Casemate
    const coreBaseY = L.plinthH - 0.03 * S;
    const casemate = markNamedPart(makeMesh('silo_bunker_core', bakeConvexEdgeHighlight(makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.14 * S, 2, 2.35, 0.88)), matConcrete));
    casemate.position.set(0, coreBaseY + L.coreH * 0.5, 0);
    animGroup.add(casemate);

    const deckPlate = markNamedPart(makeMesh('silo_upper_deck', makeRoundedBox(L.coreW * 0.84, 0.14 * S, L.coreD * 0.84, 0.06 * S, 2, 2.45), matArmor));
    deckPlate.position.set(0, L.deckY + 0.05 * S, 0);
    animGroup.add(deckPlate);

    // Corner Reinforced Buttress Piers
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.coreH * 0.92, 0.68 * S, 0.08 * S, 2, 2.4, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`silo_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matConcrete);
            b.position.set(sx * (L.coreW * 0.46), coreBaseY + L.coreH * 0.46, sz * (L.coreD * 0.46));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 3. Circular Armored Launch Collar & Recessed Silo Shaft
    const siloX = -0.22 * S;
    const siloZ = 0.06 * S;
    const collarBaseY = L.deckY + 0.08 * S;

    const collarProfile = [
        [0, 0],
        [L.rSiloOuter + 0.12 * S, 0],
        [L.rSiloOuter + 0.06 * S, L.collarH * 0.45],
        [L.rSiloOuter - 0.04 * S, L.collarH],
        [L.rSiloInner + 0.04 * S, L.collarH],
        [L.rSiloInner, L.collarH - 0.05 * S],
        [L.rSiloInner, 0.06 * S],
        [0, 0.06 * S]
    ];
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 24));
    const launchCollar = markNamedPart(makeMesh('silo_launch_collar', collarGeo, matArmor));
    launchCollar.position.set(siloX, collarBaseY, siloZ);
    animGroup.add(launchCollar);
    collarGeo.dispose();

    const pitFloorGeo = makeLatheProfile([[0, 0], [L.rSiloInner - 0.02 * S, 0], [L.rSiloInner - 0.02 * S, 0.08 * S], [0, 0.08 * S]], 20);
    const pitFloor = makeMesh('silo_shaft_floor', pitFloorGeo, matTrim);
    pitFloor.position.set(siloX, collarBaseY + 0.02 * S, siloZ);
    animGroup.add(pitFloor);
    pitFloorGeo.dispose();

    const pitGlowRingGeo = new THREE.TorusGeometry(L.rSiloInner - 0.08 * S, 0.032 * S, 8, 24);
    pitGlowRingGeo.rotateX(Math.PI * 0.5);
    const pitGlowRing = makeMesh('silo_pit_glow_ring', pitGlowRingGeo, matGlow, false);
    pitGlowRing.position.set(siloX, collarBaseY + 0.14 * S, siloZ);
    animGroup.add(pitGlowRing);
    pitGlowRingGeo.dispose();

    // 4. Stylized Strategic Missile Inside Silo Pit (revealed as hatchOpen increases)
    const missileBaseY = collarBaseY + 0.08 * S;
    const missileLift = hatchOpen * 0.48 * S;
    const missileProfile = [
        [0, 0],
        [L.rMissile, 0],
        [L.rMissile, 0.56 * S],
        [L.rMissile * 0.92, 0.72 * S],
        [L.rMissile * 0.58, 1.02 * S],
        [L.rMissile * 0.18, 1.24 * S],
        [0, 1.30 * S]
    ];
    const missileGeo = makeLatheProfile(missileProfile, 18);
    const missileBody = markNamedPart(makeMesh('silo_missile_body', missileGeo, matMissile));
    missileBody.position.set(siloX, missileBaseY + missileLift - 0.42 * S, siloZ);
    animGroup.add(missileBody);
    missileGeo.dispose();

    const warheadCapGeo = makeLatheProfile([
        [0, 0],
        [L.rMissile * 0.59, 0],
        [L.rMissile * 0.20, 0.22 * S],
        [0, 0.29 * S]
    ], 16);
    const warheadCap = makeMesh('silo_missile_warhead', warheadCapGeo, matWarhead);
    warheadCap.position.set(siloX, missileBaseY + missileLift + 0.60 * S, siloZ);
    animGroup.add(warheadCap);
    warheadCapGeo.dispose();

    const finGeo = makeRoundedBox(0.06 * S, 0.36 * S, 0.24 * S, 0.015 * S, 1, 2.5);
    for (let fi = 0; fi < 4; fi++) {
        const ang = (fi * Math.PI) * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`silo_missile_fin_${fi + 1}`, finGeo, matTrim);
        fin.position.set(siloX + Math.sin(ang) * (L.rMissile + 0.05 * S), missileBaseY + missileLift - 0.16 * S, siloZ + Math.cos(ang) * (L.rMissile + 0.05 * S));
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 5. Twin Sliding Armored Blast Doors (Prismatic Slide Pivots + Zeroed Rest Pose)
    const doorY = collarBaseY + L.collarH + L.doorLeafH * 0.5 - 0.02 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSiloOuter * 2.55, 0.14 * S, 0.22 * S, 0.03 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`silo_door_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matSteel);
        rail.position.set(siloX, collarBaseY + L.collarH - 0.05 * S, siloZ + sz * (L.doorLeafD * 0.5 + 0.06 * S));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const matHatchDecal = makeCanvasDecal('mat_silo_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 28, 0);
            ctx2d.lineTo(i + 28 - h * 0.35, h);
            ctx2d.lineTo(i - h * 0.35, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#2A3038';
        ctx2d.fillRect(16, h * 0.22, w - 32, h * 0.56);
        ctx2d.fillStyle = '#F2F4F8';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BLAST DOOR', w * 0.5, h * 0.5, w - 64);
    }, { width: 512, height: 192, roughness: 0.44, metalness: 0.12 });

    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW, L.doorLeafH, L.doorLeafD, 0.04 * S, 2, 2.45));
    const ribGeo = makeRoundedBox(L.doorLeafW * 0.86, 0.06 * S, 0.18 * S, 0.015 * S, 1, 2.5);
    const doorConfigs = [
        { tag: 'l', sgn: 1, limits: [0, L.doorSlideMax] },
        { tag: 'r', sgn: -1, limits: [-L.doorSlideMax, 0] }
    ];
    for (const cfg of doorConfigs) {
        const dPivot = mountPivotAtLocal(`silo_hatch_${cfg.tag}_pivot`, animGroup, [siloX + cfg.sgn * (L.doorLeafW * 0.5 + 0.01 * S), doorY, siloZ], {
            role: 'blast_door_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            slideAxis: [cfg.sgn, 0, 0],
            limitsMeters: { x: cfg.limits },
            defaultOpenRatio: hatchOpen
        });
        const dOffset = makeOffsetGroup(dPivot, `silo_hatch_${cfg.tag}_offset`, [0, 0, 0], [cfg.sgn * hatchOpen * L.doorSlideMax, 0, 0]);
        const leaf = markNamedPart(makeMesh(`silo_hatch_${cfg.tag}_leaf`, leafGeo, matSteel));
        dOffset.add(leaf);
        for (const rz of [-0.68 * S, 0.68 * S]) {
            const rib = makeMesh(`silo_hatch_${cfg.tag}_rib_${rz > 0 ? 'f' : 'b'}`, ribGeo, matTrim);
            rib.position.set(0, L.doorLeafH * 0.5 + 0.015 * S, rz);
            dOffset.add(rib);
        }
        mountSurfaceDecal(`silo_hatch_${cfg.tag}_decal`, leaf, matHatchDecal, [L.doorLeafW * 0.78, 0.36 * S], {
            face: '+y', offsetUV: [0, 0], surfaceOffset: 0.008 * S, parent: dOffset
        });
    }
    leafGeo.dispose();
    ribGeo.dispose();

    // 6. Asymmetric Tactical Control Blockhouse (+X / -Z Flank)
    const wingX = L.coreW * 0.34;
    const wingZ = -L.coreD * 0.24;
    const wingBaseY = L.deckY - 0.04 * S;
    const controlWing = markNamedPart(makeMesh('bunker_control_wing', bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.10 * S, 2, 2.4, 0.90)), matConcrete));
    controlWing.position.set(wingX, wingBaseY + L.wingH * 0.5, wingZ);
    animGroup.add(controlWing);

    const wingRoofCap = makeMesh('bunker_control_roof', makeRoundedBox(L.wingW * 0.94, 0.14 * S, L.wingD * 0.94, 0.04 * S, 2, 2.5), matArmor);
    wingRoofCap.position.set(wingX, wingBaseY + L.wingH + 0.04 * S, wingZ);
    animGroup.add(wingRoofCap);

    const slitFrame = markNamedPart(makeMesh('bunker_control_viewport', makeRecessedPanel(0.96 * S, 0.42 * S, 0.22 * S, 0.08 * S, 0.14 * S, 0.02 * S), matTrim));
    slitFrame.position.set(wingX, wingBaseY + L.wingH * 0.62, wingZ + L.wingD * 0.47);
    animGroup.add(slitFrame);

    const slitGlass = makeMesh('bunker_control_glass', makeRoundedBox(0.76 * S, 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    slitGlass.position.set(wingX, wingBaseY + L.wingH * 0.62, wingZ + L.wingD * 0.47 + 0.02 * S);
    animGroup.add(slitGlass);

    const chillerUnit = makeMesh('bunker_hvac_chiller', makeRoundedBox(0.58 * S, 0.36 * S, 0.52 * S, 0.04 * S, 2, 2.4), matSteel);
    chillerUnit.position.set(wingX + 0.28 * S, wingBaseY + L.wingH + 0.24 * S, wingZ + 0.38 * S);
    animGroup.add(chillerUnit);

    const matFactionBadge = makeCanvasDecal('mat_silo_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: pal.hazard, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });
    mountSurfaceDecal('bunker_wing_emblem', controlWing, matFactionBadge, [0.68 * S, 0.68 * S], {
        face: '+x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 7. Front Personnel Blast-Door Entry Vestibule (+Z Front)
    const entryX = L.coreW * 0.16;
    const entryZ = L.coreD * 0.48;
    const entryVestibule = markNamedPart(makeMesh('bunker_entry_vestibule', makeRecessedPanel(1.18 * S, 1.24 * S, 0.34 * S, 0.12 * S, 0.22 * S, 0.03 * S), matTrim));
    entryVestibule.position.set(entryX, coreBaseY + 0.64 * S, entryZ);
    animGroup.add(entryVestibule);

    const entryDoorLeaf = makeMesh('bunker_entry_blast_door', makeRoundedBox(0.86 * S, 0.96 * S, 0.10 * S, 0.02 * S, 1, 2.5), matSteel);
    entryDoorLeaf.position.set(entryX, coreBaseY + 0.62 * S, entryZ - 0.02 * S);
    animGroup.add(entryDoorLeaf);

    const entryBrow = makeMesh('bunker_entry_brow', makeRoundedBox(1.42 * S, 0.16 * S, 0.48 * S, 0.03 * S, 2, 2.45), matArmor);
    entryBrow.position.set(entryX, coreBaseY + 1.30 * S, entryZ + 0.12 * S);
    animGroup.add(entryBrow);

    const entryStrobe = makeMesh('bunker_entry_strobe', new THREE.SphereGeometry(0.08 * S, 8, 6), matGlow, false);
    entryStrobe.position.set(entryX, coreBaseY + 1.42 * S, entryZ + 0.24 * S);
    animGroup.add(entryStrobe);

    // Front Fascia 512px Hazard Stencil Plaque
    const matHazardPlaque = makeCanvasDecal('mat_silo_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#22262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SILO 04 // CAUTION', w * 0.5, h * 0.5, w - 64);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('bunker_front_plaque', casemate, matHazardPlaque, [1.55 * S, 0.46 * S], {
        face: '+z', offsetUV: [-0.88 * S, 0.18 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 8. Rear Exhaust Blast Deflector Vents (-Z Back-3/4 Polish)
    const ventHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.88 * S, 0.58 * S, 0.06 * S, 2, 2.4, 0.85));
    const ventGrilleGeo = makeRecessedPanel(0.72 * S, 0.58 * S, 0.16 * S, 0.07 * S, 0.10 * S, 0.015 * S);
    for (const sx of [-1, 1]) {
        const vx = sx * (L.coreW * 0.26);
        const vz = -L.coreD * 0.50;
        const hood = markNamedPart(makeMesh(`silo_exhaust_hood_${sx > 0 ? 'l' : 'r'}`, ventHoodGeo, matArmor));
        hood.position.set(vx, coreBaseY + 0.62 * S, vz);
        const grille = makeMesh(`silo_exhaust_grille_${sx > 0 ? 'l' : 'r'}`, ventGrilleGeo, matTrim);
        grille.position.set(vx, coreBaseY + 0.58 * S, vz - 0.26 * S);
        grille.rotation.y = Math.PI;
        animGroup.add(hood, grille);
    }
    ventHoodGeo.dispose();
    ventGrilleGeo.dispose();

    // 9. Perimeter Warning Beacons & Plinth Bollards
    const beaconBaseGeo = makeRoundedBox(0.22 * S, 0.16 * S, 0.22 * S, 0.03 * S, 1, 2.5);
    const beaconBulbGeo = new THREE.SphereGeometry(0.075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = siloX + sx * (L.rSiloOuter + 0.16 * S);
            const bz = siloZ + sz * (L.rSiloOuter + 0.16 * S);
            if (bx > wingX - L.wingW * 0.58 && bz < wingZ + L.wingD * 0.58) continue;
            const bb = makeMesh(`silo_beacon_base_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beaconBaseGeo, matTrim);
            bb.position.set(bx, L.deckY + 0.14 * S, bz);
            const bulb = makeMesh(`silo_beacon_bulb_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, beaconBulbGeo, matGlow, false);
            bulb.position.set(bx, L.deckY + 0.26 * S, bz);
            animGroup.add(bb, bulb);
        }
    }
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    const bollardGeo = makeRoundedBox(0.22 * S, 0.52 * S, 0.22 * S, 0.04 * S, 1, 2.5);
    for (const [fx, fz] of [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]]) {
        const bol = makeMesh(`silo_bollard_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, bollardGeo, matHazard);
        placeOnPlinth(bol, plinth, { xRatio: fx, zRatio: fz, margin: 0.18 * S, embed: 0.03 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 10. Optional Rotating Radar Mast, Floodlights & Armored Conduit Pipes (Structure Knob)
    if (hasRadarAndFloodlights) {
        const mastBaseX = wingX - 0.22 * S;
        const mastBaseZ = wingZ - 0.34 * S;
        const mastBaseY = wingBaseY + L.wingH + 0.08 * S;

        const mastPedestal = makeMesh('silo_radar_pedestal', makeRoundedBox(0.46 * S, 0.26 * S, 0.46 * S, 0.05 * S, 1, 2.5), matTrim);
        mastPedestal.position.set(mastBaseX, mastBaseY + 0.12 * S, mastBaseZ);
        animGroup.add(mastPedestal);

        makeStrutBetween('silo_radar_mast_column', [mastBaseX, mastBaseY + 0.20 * S, mastBaseZ], [mastBaseX, mastBaseY + 1.05 * S, mastBaseZ], [0.09 * S, 0.065 * S], matSteel, { parent: animGroup, embed: 0.03 * S });

        const radarPivot = mountPivotAtLocal('radar_dish_pivot', animGroup, [mastBaseX, mastBaseY + 1.08 * S, mastBaseZ], {
            role: 'radar_scan',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 10, spinAxis: 'y' }
        });
        const radarOffset = makeOffsetGroup(radarPivot, 'radar_dish_offset', [-0.28, 0.35, 0], [0, 0, 0]);
        const dishHub = makeMesh('silo_radar_hub', makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.04 * S, 1, 2.5), matTrim);
        radarOffset.add(dishHub);

        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDish * 0.45, 0.04 * S],
            [L.rDish, 0.20 * S],
            [L.rDish, 0.26 * S],
            [L.rDish * 0.45, 0.10 * S],
            [0, 0.06 * S]
        ], 18);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('silo_radar_dish', dishGeo, matSteel));
        dishMesh.position.set(0, 0, 0.08 * S);
        radarOffset.add(dishMesh);
        dishGeo.dispose();

        makeStrutBetween('silo_radar_feedhorn', [0, 0, 0.10 * S], [0, 0, 0.46 * S], [0.025 * S, 0.04 * S], matHazard, { parent: radarOffset, embed: 0.02 * S });

        const conduitGeo = makeTaperedTube([
            [wingX - L.wingW * 0.46, L.deckY + 0.18 * S, wingZ + 0.42 * S],
            [siloX + L.rSiloOuter * 0.72, L.deckY + 0.18 * S, wingZ + 0.42 * S],
            [siloX + L.rSiloOuter * 0.72, L.deckY + 0.18 * S, siloZ + 0.65 * S]
        ], 0.065 * S, 14, 8, { profile: 'round' });
        const conduitMesh = makeMesh('silo_power_conduit', conduitGeo, matSteel);
        animGroup.add(conduitMesh);
        conduitGeo.dispose();

        const lampHeadGeo = makeRoundedBox(0.32 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5);
        const lampLensGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (const [li, lx, lz, ry] of [
            [1, -L.coreW * 0.38, L.coreD * 0.34, 0.65],
            [2, -L.coreW * 0.38, -L.coreD * 0.34, 2.45]
        ]) {
            makeStrutBetween(`silo_flood_pole_${li}`, [lx, L.deckY + 0.04 * S, lz], [lx, L.deckY + 0.96 * S, lz], 0.045 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
            const head = makeMesh(`silo_flood_head_${li}`, lampHeadGeo, matTrim);
            head.position.set(lx, L.deckY + 0.98 * S, lz);
            head.rotation.y = ry;
            const lens = makeMesh(`silo_flood_lens_${li}`, lampLensGeo, matGlow, false);
            lens.position.set(lx + Math.sin(ry) * 0.12 * S, L.deckY + 0.98 * S, lz + Math.cos(ry) * 0.12 * S);
            lens.rotation.y = ry;
            animGroup.add(head, lens);
        }
        lampHeadGeo.dispose();
        lampLensGeo.dispose();
    }

    // 11. Mandatory Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [entryX, L.plinthH, entryZ + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [wingX, wingBaseY + L.wingH + 0.16 * S, wingZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [siloX, collarBaseY + L.collarH + 0.08 * S, siloZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_impact'] });

    addAutoCollider([plinth, casemate, launchCollar], { name: 'col_silo_bunker_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([controlWing, wingRoofCap], { name: 'col_silo_control_wing', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}