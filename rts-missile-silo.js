// Asset: rts_missile_silo | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (RTS Fortified Launch Silo) | Rig: static_diorama + articulated blast doors, missile lift & radar
// Features: Recessed launch bay, twin prismatic blast doors, vertical missile elevator, asymmetric control bunker & rotating radar

export const meta = {
    id: 'rts_missile_silo',
    name: 'RTS Fortified Missile Silo',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'launch_bay', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'military', 'silo', 'missile', 'bunker', 'launchpad', 'base', 'structure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_hazard', options: ['olive_hazard', 'arctic_cobalt', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        siloWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasCommandBunkerAndRadar: { type: 'boolean', group: 'structure', default: true },
        doorOpenRatio: { type: 'number', group: 'state', default: 0.55, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Launch Ready',
            values: { colorway: 'olive_hazard', accentColor: '', siloWidth: 5.4, hasCommandBunkerAndRadar: true, doorOpenRatio: 0.55, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sealed Blast Bunker',
            values: { colorway: 'olive_hazard', accentColor: '', siloWidth: 4.8, hasCommandBunkerAndRadar: false, doorOpenRatio: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Desert Full Deployment',
            values: { colorway: 'desert_sand', accentColor: '', siloWidth: 6.2, hasCommandBunkerAndRadar: true, doorOpenRatio: 1.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arctic Red Alert',
            values: { colorway: 'arctic_cobalt', accentColor: '#FF3B6B', siloWidth: 5.6, hasCommandBunkerAndRadar: true, doorOpenRatio: 0.85, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stealth Forward Pad',
            values: { colorway: 'arctic_cobalt', accentColor: '#00E5FF', siloWidth: 5.2, hasCommandBunkerAndRadar: false, doorOpenRatio: 0.35, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_radar_outpost', 'rts_anti_air_turret', 'rts_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, placeOnPlinth, mountPivotAtLocal,
        makeOffsetGroup, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_hazard', 'arctic_cobalt', 'desert_sand'], 'olive_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const siloWidth = clamp(options.siloWidth, 4.8, 6.2, 5.4);
    const hasCommandBunkerAndRadar = options.hasCommandBunkerAndRadar !== undefined ? Boolean(options.hasCommandBunkerAndRadar) : true;
    const doorOpenRatio = clamp(options.doorOpenRatio, 0.0, 1.0, 0.55);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, siloWidth, hasCommandBunkerAndRadar, doorOpenRatio, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_hazard: {
            concrete: '#7A828C', armor: '#4B5E46', steel: '#3A414A', hazard: '#E5A823',
            missileBody: '#EAE6DC', missileNose: '#C93B4B', brass: '#D4A24C', glow: '#FF9E2C'
        },
        arctic_cobalt: {
            concrete: '#8D98A6', armor: '#3A5878', steel: '#2E3642', hazard: '#E89B2D',
            missileBody: '#EEF5FB', missileNose: '#2F6FD6', brass: '#B8C4D0', glow: '#00E5FF'
        },
        desert_sand: {
            concrete: '#9C8E7A', armor: '#B89764', steel: '#453F3A', hazard: '#D97B29',
            missileBody: '#F2EAD9', missileNose: '#B84038', brass: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseW = siloWidth * S;
    const bunkerW = baseW * 0.82;
    const bunkerD = baseW * 0.78;
    const bunkerH = 1.85 * S;
    const plinthH = 0.34 * S;
    const deckTopY = plinthH + bunkerH - 0.02 * S;
    const pitOuterW = bunkerW * 0.62;
    const pitOuterD = bunkerD * 0.62;
    const pitBorder = 0.28 * S;
    const pitH = 1.62 * S;
    const pitRecess = 1.46 * S;
    const pitFloorY = deckTopY - pitRecess + 0.08 * S;
    const doorW = (pitOuterW - pitBorder * 1.15) * 0.5;
    const doorD = pitOuterD - pitBorder * 0.85;
    const doorH = 0.22 * S;
    const doorSlideMax = doorW * 1.06;
    const doorBotY = deckTopY + 0.08 * S;
    const liftRatio = Math.max(0, (doorOpenRatio - 0.25) / 0.75);
    const missileH = 1.44 * S;
    const missileLiftMax = 2.40 * S;
    const rMissile = 0.38 * S;

    const L = strictLayout({
        S,
        plinthW: baseW + (hasCommandBunkerAndRadar ? 1.55 * S : 0.75 * S),
        plinthH,
        plinthD: baseW * 0.94,
        bunkerW,
        bunkerH,
        bunkerD,
        deckTopY,
        pitOuterW,
        pitOuterD,
        pitBorder,
        pitH,
        pitRecess,
        pitFloorY,
        doorW,
        doorD,
        doorH,
        doorSlideMax,
        doorBotY,
        doorY: doorBotY + doorH * 0.5,
        doorRestX: doorW * 0.5 + 0.02 * S,
        liftRatio,
        missileH,
        missileLiftMax,
        missileBaseY: pitFloorY + 0.04 * S,
        rMissile,
        bunkerWingX: bunkerW * 0.5 + 0.62 * S,
        bunkerWingW: 1.48 * S,
        bunkerWingH: 1.42 * S,
        bunkerWingD: 2.05 * S
    });

    const matConcrete = makeMat('mat_silo_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_silo_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.50, metalness: 0.16, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_silo_dark_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_silo_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.08
    });
    const matMissileBody = makeMat('mat_silo_missile_body', 'primary_surface', {
        color: pal.missileBody, roughness: 0.38, metalness: 0.20
    });
    const matMissileNose = makeMat('mat_silo_missile_nose', 'cloth_accent', {
        color: pal.missileNose, roughness: 0.34, metalness: 0.12
    });
    const matBrass = makeMat('mat_silo_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matShaftDark = makeMat('mat_silo_shaft_dark', 'stone_mineral', {
        color: '#20242C', roughness: 0.92, metalness: 0.04
    });
    const matGlass = makeMat('mat_silo_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_silo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silo_concrete) matByName.mat_silo_concrete.color.set(p.concrete);
        if (matByName.mat_silo_armor) matByName.mat_silo_armor.color.set(p.armor);
        if (matByName.mat_silo_dark_steel) matByName.mat_silo_dark_steel.color.set(p.steel);
        if (matByName.mat_silo_hazard) matByName.mat_silo_hazard.color.set(p.hazard);
        if (matByName.mat_silo_missile_body) matByName.mat_silo_missile_body.color.set(p.missileBody);
        if (matByName.mat_silo_missile_nose) matByName.mat_silo_missile_nose.color.set(p.missileNose);
        if (matByName.mat_silo_brass) matByName.mat_silo_brass.color.set(p.brass);
        if (matByName.mat_silo_glow) {
            matByName.mat_silo_glow.color.set(g);
            setDayEmissive(matByName.mat_silo_glow, g, 0.35);
            setNightEmissive(matByName.mat_silo_glow, g, 1.65);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'silo_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45),
        matConcrete
    ));
    plinth.position.set(hasCommandBunkerAndRadar ? 0.35 * S : 0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bunkerBody = markNamedPart(makeMesh(
        'silo_bunker_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.14 * S, 2, 2.45, 0.90)),
        matConcrete
    ));
    bunkerBody.position.set(0, L.plinthH + L.bunkerH * 0.5 - 0.02 * S, 0);
    animGroup.add(bunkerBody);

    const armorSkirt = makeMesh(
        'silo_armor_skirt',
        makeRoundedBox(L.bunkerW + 0.14 * S, 0.54 * S, L.bunkerD + 0.14 * S, 0.08 * S, 2, 2.5, 0.96),
        matArmor
    );
    armorSkirt.position.set(0, L.plinthH + 0.26 * S, 0);
    animGroup.add(armorSkirt);

    const deckRim = markNamedPart(makeMesh(
        'silo_deck_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.88, 0.18 * S, L.bunkerD * 0.88, 0.06 * S, 2, 2.5)),
        matSteel
    ));
    deckRim.position.set(0, L.deckTopY - 0.04 * S, 0);
    animGroup.add(deckRim);

    const launchPit = markNamedPart(makeMesh(
        'silo_launch_pit',
        makeRecessedPanel(L.pitOuterW, L.pitH, L.pitOuterD, L.pitBorder, L.pitRecess, 0.05 * S, { face: '+y' }),
        matShaftDark
    ));
    launchPit.position.set(0, L.deckTopY - L.pitH * 0.5 + 0.06 * S, 0);
    animGroup.add(launchPit);

    const guideGeo = makeRoundedBox(0.10 * S, L.pitRecess * 0.90, 0.10 * S, 0.02 * S, 1, 2.5);
    const pitInnerHalfW = (L.pitOuterW - L.pitBorder * 2) * 0.5 - 0.06 * S;
    const pitInnerHalfD = (L.pitOuterD - L.pitBorder * 2) * 0.5 - 0.06 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const guide = makeMesh(`silo_shaft_guide_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, guideGeo, matSteel);
            guide.position.set(sx * pitInnerHalfW, L.pitFloorY + L.pitRecess * 0.45, sz * pitInnerHalfD);
            animGroup.add(guide);
        }
    }
    guideGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.bunkerH * 0.86, 0.46 * S, 0.06 * S, 2, 2.5, 0.78));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const buttress = makeMesh(`silo_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matArmor);
            buttress.position.set(sx * (L.bunkerW * 0.44), L.plinthH + L.bunkerH * 0.42, sz * (L.bunkerD * 0.44));
            animGroup.add(buttress);
        }
    }
    buttressGeo.dispose();

    const railLen = L.pitOuterW + L.doorSlideMax * 1.65;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, 0.09 * S, 0.16 * S, 0.02 * S, 1, 2.5));
    const railZ = L.doorD * 0.40;
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`silo_blast_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matSteel);
        rail.position.set(0, L.deckTopY + 0.045 * S, sz * railZ);
        animGroup.add(rail);
        for (const sx of [-1, 1]) {
            const outX = sx * (L.bunkerW * 0.46);
            makeStrutBetween(
                `silo_rail_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [outX, L.plinthH + L.bunkerH * 0.56, sz * railZ],
                [sx * (railLen * 0.44), L.deckTopY + 0.03 * S, sz * railZ],
                0.065 * S, matSteel, { parent: animGroup, embed: 0.04 * S }
            );
        }
    }
    railGeo.dispose();

    const matDoorHazard = makeCanvasDecal('mat_silo_door_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.steel;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        const stripeW = 48;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - h * 0.65, h);
            ctx2d.lineTo(x - h * 0.65, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#20242C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.18 });

    const doorLPivot = mountPivotAtLocal('door_l_pivot', animGroup, [L.doorRestX, L.doorY, 0], {
        role: 'blast_door_l',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [0, L.doorSlideMax] },
        defaultOpenRatio: doorOpenRatio
    });
    const doorRPivot = mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorRestX, L.doorY, 0], {
        role: 'blast_door_r',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [-L.doorSlideMax, 0] },
        defaultOpenRatio: doorOpenRatio
    });

    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, 0], pos: [L.doorSlideMax * doorOpenRatio, 0, 0] });
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, 0, 0], pos: [-L.doorSlideMax * doorOpenRatio, 0, 0] });

    const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.045 * S, 2, 2.5));
    const doorRibGeo = makeRoundedBox(L.doorW * 0.72, 0.07 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    const doorShoeGeo = makeRoundedBox(L.doorW * 0.24, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const boltGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.05 * S, 6);

    for (const [side, host, sgn] of [['l', doorLOffset, 1], ['r', doorROffset, -1]]) {
        const slab = markNamedPart(makeMesh(`blast_door_${side}_slab`, doorSlabGeo, matArmor));
        host.add(slab);

        for (const dz of [-L.doorD * 0.26, L.doorD * 0.26]) {
            const rib = makeMesh(`blast_door_${side}_rib_${dz > 0 ? 'f' : 'b'}`, doorRibGeo, matSteel);
            rib.position.set(0, L.doorH * 0.5 + 0.02 * S, dz);
            host.add(rib);
        }

        for (const sz of [-1, 1]) {
            const shoe = makeMesh(`blast_door_${side}_shoe_${sz > 0 ? 'f' : 'b'}`, doorShoeGeo, matBrass);
            shoe.position.set(sgn * L.doorW * 0.26, -L.doorH * 0.5 - 0.02 * S, sz * railZ);
            host.add(shoe);
        }

        for (const bx of [-L.doorW * 0.38, L.doorW * 0.38]) {
            for (const bz of [-L.doorD * 0.40, L.doorD * 0.40]) {
                const bolt = makeMesh(`blast_door_${side}_bolt_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matBrass);
                bolt.position.set(bx, L.doorH * 0.5 + 0.015 * S, bz);
                host.add(bolt);
            }
        }

        mountSurfaceDecal(`blast_door_${side}_hazard_decal`, slab, matDoorHazard, [L.doorW * 0.82, 0.24 * S], {
            face: '+y',
            offsetUV: [0, 0],
            surfaceOffset: 0.008 * S,
            parent: host
        });
    }
    doorSlabGeo.dispose();
    doorRibGeo.dispose();
    doorShoeGeo.dispose();
    boltGeo.dispose();

    const missileLiftPivot = mountPivotAtLocal('missile_lift_pivot', animGroup, [0, L.missileBaseY, 0], {
        role: 'missile_elevator',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.missileLiftMax] },
        defaultOpenRatio: L.liftRatio
    });
    const missileOffset = makeOffsetGroup(missileLiftPivot, 'missile_lift_offset', {
        rot: [0, 0, 0],
        pos: [0, L.missileLiftMax * L.liftRatio, 0]
    });

    const cradleRing = makeMesh('missile_launch_cradle', makeRoundedBox(L.rMissile * 2.35, 0.14 * S, L.rMissile * 2.35, 0.03 * S, 1, 2.5), matSteel);
    cradleRing.position.set(0, 0.07 * S, 0);
    missileOffset.add(cradleRing);

    const missileBodyGeo = makeLatheProfile([
        [0, 0.10 * S],
        [L.rMissile * 0.78, 0.10 * S],
        [L.rMissile * 0.92, 0.20 * S],
        [L.rMissile, 0.34 * S],
        [L.rMissile, L.missileH * 0.68],
        [L.rMissile * 0.86, L.missileH * 0.72],
        [0, L.missileH * 0.72]
    ], 18);
    const missileBody = markNamedPart(makeMesh('silo_missile_fuselage', missileBodyGeo, matMissileBody));
    missileOffset.add(missileBody);
    missileBodyGeo.dispose();

    const noseGeo = makeLatheProfile([
        [0, L.missileH * 0.69],
        [L.rMissile * 0.92, L.missileH * 0.69],
        [L.rMissile * 0.84, L.missileH * 0.78],
        [L.rMissile * 0.56, L.missileH * 0.90],
        [L.rMissile * 0.20, L.missileH * 0.98],
        [0, L.missileH]
    ], 18);
    const missileNose = markNamedPart(makeMesh('silo_missile_warhead', noseGeo, matMissileNose));
    missileOffset.add(missileNose);
    noseGeo.dispose();

    const bandGeo = new THREE.CylinderGeometry(L.rMissile * 1.03, L.rMissile * 1.03, 0.09 * S, 18);
    const missileBand = makeMesh('silo_missile_band', bandGeo, matHazard);
    missileBand.position.set(0, L.missileH * 0.50, 0);
    missileOffset.add(missileBand);
    bandGeo.dispose();

    const finPts = [
        [0, 0],
        [0.24 * S, 0.04 * S],
        [0.20 * S, 0.32 * S],
        [0, 0.44 * S]
    ];
    const finGeo = makeBeveledExtrude(finPts, 0.055 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.015 * S });
    for (let fi = 0; fi < 4; fi++) {
        const ang = fi * Math.PI * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`silo_missile_fin_${fi + 1}`, finGeo, matMissileNose);
        fin.position.set(Math.cos(ang) * (L.rMissile * 0.86), 0.16 * S, Math.sin(ang) * (L.rMissile * 0.86));
        fin.rotation.y = -ang;
        missileOffset.add(fin);
    }
    finGeo.dispose();

    const entryPortal = markNamedPart(makeMesh(
        'silo_front_entry_alcove',
        makeRecessedPanel(1.36 * S, 1.32 * S, 0.38 * S, 0.16 * S, 0.24 * S, 0.03 * S, { face: '+z' }),
        matSteel
    ));
    entryPortal.position.set(0, L.plinthH + 0.66 * S, L.bunkerD * 0.5 + 0.04 * S);
    animGroup.add(entryPortal);

    const entryBrow = makeMesh('silo_entry_brow', makeRoundedBox(1.56 * S, 0.16 * S, 0.46 * S, 0.03 * S, 2, 2.5), matArmor);
    entryBrow.position.set(0, L.plinthH + 1.36 * S, L.bunkerD * 0.5 + 0.14 * S);
    animGroup.add(entryBrow);

    const entryStep = makeMesh('silo_entry_step', makeRoundedBox(1.52 * S, 0.16 * S, 0.48 * S, 0.03 * S, 1, 2.5), matConcrete);
    entryStep.position.set(0, L.plinthH + 0.06 * S, L.bunkerD * 0.5 + 0.32 * S);
    animGroup.add(entryStep);

    const matPlaque = makeCanvasDecal('mat_silo_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SILO-04', w * 0.5, h * 0.40, w - 64);
        ctx2d.fillStyle = '#EAE6DC';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('LAUNCH BAY', w * 0.5, h * 0.74, w - 64);
    }, { width: 512, height: 192, roughness: 0.40, metalness: 0.15 });
    mountSurfaceDecal('silo_front_signage', entryBrow, matPlaque, [1.24 * S, 0.44 * S], {
        face: '+z', offsetUV: [0, 0.18 * S], surfaceOffset: 0.014 * S, parent: animGroup
    });

    const ventPanelGeo = makeRecessedPanel(1.18 * S, 0.92 * S, 0.34 * S, 0.14 * S, 0.20 * S, 0.03 * S, { face: '-z' });
    const ventHoodGeo = makeRoundedBox(1.32 * S, 0.16 * S, 0.42 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const vx = sx * (L.bunkerW * 0.24);
        const vent = markNamedPart(makeMesh(`silo_rear_exhaust_${sx > 0 ? 'l' : 'r'}`, ventPanelGeo, matSteel));
        vent.position.set(vx, L.plinthH + 0.78 * S, -(L.bunkerD * 0.5 + 0.04 * S));
        const hood = makeMesh(`silo_rear_hood_${sx > 0 ? 'l' : 'r'}`, ventHoodGeo, matArmor);
        hood.position.set(vx, L.plinthH + 1.28 * S, -(L.bunkerD * 0.5 + 0.12 * S));
        hood.rotation.x = -0.22;
        animGroup.add(vent, hood);
    }
    ventPanelGeo.dispose();
    ventHoodGeo.dispose();

    const genBox = markNamedPart(makeMesh('silo_side_generator', makeRoundedBox(0.74 * S, 0.88 * S, 1.32 * S, 0.06 * S, 2, 2.5), matArmor));
    genBox.position.set(-(L.bunkerW * 0.5 + 0.28 * S), L.plinthH + 0.42 * S, 0.15 * S);
    animGroup.add(genBox);

    const conduitGeo = makeTaperedTube([
        [-(L.bunkerW * 0.5 + 0.28 * S), L.plinthH + 0.84 * S, 0.15 * S],
        [-(L.bunkerW * 0.5 + 0.24 * S), L.plinthH + 1.18 * S, 0.15 * S],
        [-(L.bunkerW * 0.46), L.plinthH + 1.18 * S, 0.15 * S]
    ], 0.075 * S, 12, 8);
    animGroup.add(makeMesh('silo_generator_conduit', conduitGeo, matSteel));
    conduitGeo.dispose();

    const beaconPostGeo = makeRoundedBox(0.28 * S, 0.54 * S, 0.28 * S, 0.04 * S, 1, 2.5);
    const beaconDomeGeo = new THREE.SphereGeometry(0.11 * S, 10, 8);
    for (const [bx, bz, tag] of [
        [-0.86, 0.82, 'rf'], [0.86, 0.82, 'lf'],
        [-0.86, -0.82, 'rb'], [0.86, -0.82, 'lb']
    ]) {
        const post = makeMesh(`silo_beacon_post_${tag}`, beaconPostGeo, matSteel);
        placeOnPlinth(post, plinth, { xRatio: bx, zRatio: bz, margin: 0.18 * S, embed: 0.03 * S });
        animGroup.add(post);
        const dome = makeMesh(`silo_beacon_dome_${tag}`, beaconDomeGeo, matGlow, false);
        dome.position.set(post.position.x, post.position.y + 0.30 * S, post.position.z);
        animGroup.add(dome);
    }
    beaconPostGeo.dispose();
    beaconDomeGeo.dispose();

    const stripGeo = makeRoundedBox(0.95 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const strip = makeMesh(`silo_deck_status_strip_${sz > 0 ? 'f' : 'b'}`, stripGeo, matGlow, false);
        strip.position.set(0, L.deckTopY + 0.04 * S, sz * (L.pitOuterD * 0.5 + 0.18 * S));
        animGroup.add(strip);
    }
    stripGeo.dispose();

    let wingBunker = null;
    if (hasCommandBunkerAndRadar) {
        wingBunker = markNamedPart(makeMesh(
            'silo_command_bunker',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerWingW, L.bunkerWingH, L.bunkerWingD, 0.10 * S, 2, 2.45, 0.90)),
            matConcrete
        ));
        wingBunker.position.set(L.bunkerWingX, L.plinthH + L.bunkerWingH * 0.5 - 0.02 * S, -0.10 * S);
        animGroup.add(wingBunker);

        const wingRoof = makeMesh(
            'silo_command_roof',
            makeRoundedBox(L.bunkerWingW * 0.94, 0.16 * S, L.bunkerWingD * 0.94, 0.04 * S, 2, 2.5),
            matArmor
        );
        wingRoof.position.set(L.bunkerWingX, L.plinthH + L.bunkerWingH + 0.04 * S, -0.10 * S);
        animGroup.add(wingRoof);

        const slitFrame = makeMesh(
            'silo_command_visor_frame',
            makeRecessedPanel(0.92 * S, 0.38 * S, 0.22 * S, 0.08 * S, 0.12 * S, 0.02 * S, { face: '+z' }),
            matSteel
        );
        slitFrame.position.set(L.bunkerWingX, L.plinthH + L.bunkerWingH * 0.66, -0.10 * S + L.bunkerWingD * 0.48);
        const slitGlass = makeMesh('silo_command_visor_glass', makeRoundedBox(0.74 * S, 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlass, false);
        slitGlass.position.set(L.bunkerWingX, L.plinthH + L.bunkerWingH * 0.66, -0.10 * S + L.bunkerWingD * 0.48 + 0.03 * S);
        const slitGlow = makeMesh('silo_command_console_glow', makeRoundedBox(0.68 * S, 0.16 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlow, false);
        slitGlow.position.set(L.bunkerWingX, L.plinthH + L.bunkerWingH * 0.66, -0.10 * S + L.bunkerWingD * 0.48 - 0.01 * S);
        animGroup.add(slitFrame, slitGlass, slitGlow);

        const rTank = 0.28 * S;
        const tankH = 1.05 * S;
        const tankGeo = makeLatheProfile([
            [0, 0],
            [rTank * 0.85, 0],
            [rTank, 0.10 * S],
            [rTank, tankH - 0.14 * S],
            [rTank * 0.72, tankH - 0.03 * S],
            [0, tankH]
        ], 14);
        const coolantTank = markNamedPart(makeMesh('silo_coolant_tank', tankGeo, matHazard));
        coolantTank.position.set(L.bunkerWingX + L.bunkerWingW * 0.22, L.plinthH - 0.02 * S, 0.92 * S);
        animGroup.add(coolantTank);
        tankGeo.dispose();

        makeStrutBetween(
            'silo_coolant_pipe',
            [L.bunkerWingX + L.bunkerWingW * 0.22, L.plinthH + 0.74 * S, 0.92 * S],
            [L.bunkerW * 0.46, L.plinthH + 0.74 * S, 0.92 * S],
            0.055 * S, matBrass, { parent: animGroup, embed: 0.04 * S }
        );

        const mastBaseY = L.plinthH + L.bunkerWingH + 0.10 * S;
        const radarPedestal = makeMesh('silo_radar_pedestal', makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.05 * S, 1, 2.5, 0.82), matSteel);
        radarPedestal.position.set(L.bunkerWingX, mastBaseY + 0.20 * S, -0.22 * S);
        animGroup.add(radarPedestal);

        const radarPivot = mountPivotAtLocal('radar_dish_pivot', animGroup, [L.bunkerWingX, mastBaseY + 0.42 * S, -0.22 * S], {
            role: 'radar_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });

        const mastPost = makeMesh('silo_radar_mast', new THREE.CylinderGeometry(0.075 * S, 0.10 * S, 0.65 * S, 10), matSteel);
        mastPost.position.set(0, 0.30 * S, 0);
        radarPivot.add(mastPost);

        const rDish = 0.52 * S;
        const dishGeo = makeLatheProfile([
            [0, 0],
            [rDish * 0.45, 0.04 * S],
            [rDish, 0.20 * S],
            [rDish * 0.94, 0.24 * S],
            [rDish * 0.42, 0.10 * S],
            [0, 0.07 * S]
        ], 16);
        const radarDish = markNamedPart(makeMesh('silo_radar_dish', dishGeo, matMissileBody));
        radarDish.position.set(0, 0.56 * S, 0.06 * S);
        radarDish.rotation.x = Math.PI * 0.42;
        radarPivot.add(radarDish);
        dishGeo.dispose();

        const feedHorn = makeMesh('silo_radar_feed_horn', new THREE.CylinderGeometry(0.03 * S, 0.05 * S, 0.32 * S, 8), matBrass);
        feedHorn.position.set(0, 0.56 * S, 0.26 * S);
        feedHorn.rotation.x = Math.PI * 0.42;
        radarPivot.add(feedHorn);

        const radarTipGlow = makeMesh('silo_radar_beacon', new THREE.SphereGeometry(0.065 * S, 8, 6), matGlow, false);
        radarTipGlow.position.set(0, 0.66 * S, 0.40 * S);
        radarPivot.add(radarTipGlow);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.bunkerD * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.deckTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('launch_muzzle', missileOffset, [0, L.missileH + 0.06 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle', 'vfx_thruster'] });

    addAutoCollider([plinth, bunkerBody], { name: 'col_silo_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (wingBunker) {
        addAutoCollider(wingBunker, { name: 'col_silo_command_wing', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}