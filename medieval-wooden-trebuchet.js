// Asset: medieval_wooden_trebuchet | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'medieval_wooden_trebuchet',
    name: 'Medieval Wooden Trebuchet',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['siege_engine', 'rotary_machinery', 'projectile_launcher', 'night_brazier'],
    sceneTags: ['trebuchet', 'siege', 'medieval', 'catapult', 'turret', 'wooden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'royal_crimson', 'forest_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.75, step: 0.2 },
        hasSiegeKit: { type: 'boolean', group: 'structure', default: true },
        armCockRatio: { type: 'number', group: 'state', default: 0.25, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak & Iron Siege Hero',
            values: { colorway: 'oak_iron', accentColor: '', frameHeight: 2.35, hasSiegeKit: true, armCockRatio: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Trebuchet',
            values: { colorway: 'oak_iron', accentColor: '', frameHeight: 1.95, hasSiegeKit: false, armCockRatio: 0.15, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Warwolf Siege Engine',
            values: { colorway: 'royal_crimson', accentColor: '', frameHeight: 2.75, hasSiegeKit: true, armCockRatio: 0.40, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Siege Launch Ready',
            values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', frameHeight: 2.35, hasSiegeKit: true, armCockRatio: 0.80, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Forest Garrison Skid Frame',
            values: { colorway: 'forest_ranger', accentColor: '#FF9E2C', frameHeight: 2.55, hasSiegeKit: false, armCockRatio: 0.65, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_battering_ram', 'medieval_siege_tower', 'medieval_castle_gatehouse', 'medieval_stone_ballista'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'royal_crimson', 'forest_ranger'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameHeight = clamp(options.frameHeight, 1.95, 2.75, 2.35);
    const hasSiegeKit = options.hasSiegeKit !== undefined ? Boolean(options.hasSiegeKit) : true;
    const armCockRatio = clamp(options.armCockRatio, 0, 1, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameHeight, hasSiegeKit, armCockRatio, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_iron: { woodMain: '#9C6B3F', woodDark: '#6A4322', iron: '#3A414A', brass: '#D4A24C', banner: '#C93B4B', glow: '#FF9E2C' },
        royal_crimson: { woodMain: '#8C5932', woodDark: '#59341B', iron: '#343B46', brass: '#E2B454', banner: '#B82B3A', glow: '#FF9E2C' },
        forest_ranger: { woodMain: '#8E663E', woodDark: '#5C3F23', iron: '#3D444C', brass: '#CFA04A', banner: '#3B8C5A', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wheelLift = hasSiegeKit ? 0.16 * S : 0;
    const beamThick = 0.18 * S;
    const skidY = wheelLift + beamThick * 0.5;
    const axleY = skidY + frameHeight * S;

    const L = strictLayout({
        S,
        wheelLift,
        beamThick,
        skidY,
        baseL: 3.55 * S,
        frameHalfW: 0.72 * S,
        axleY,
        axleZ: 0.34 * S,
        armShortLen: 0.80 * S,
        armLongLen: 2.38 * S,
        rAxle: 0.068 * S,
        rWheel: 0.36 * S,
        wheelThick: 0.11 * S,
        rWinch: 0.11 * S,
        winchY: skidY + 0.38 * S,
        winchZ: -1.24 * S,
        cwDrop: 0.56 * S,
        cwW: 0.86 * S,
        cwH: 0.66 * S,
        cwD: 0.72 * S,
        rBoulder: 0.21 * S
    });

    const matWoodMain = makeMat('mat_treb_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_treb_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_treb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_treb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matWinchWood = makeMat('mat_treb_winch_wood', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matStone = makeMat('mat_treb_stone', 'stone_mineral', {
        color: '#7A828E', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matRope = makeMat('mat_treb_rope', 'cloth_accent', {
        color: '#C9B182', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matLeather = makeMat('mat_treb_leather', 'cloth_accent', {
        color: '#5A3A22', roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBanner = makeMat('mat_treb_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matEmber = makeMat('mat_treb_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_treb_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.banner, primaryColor: pal.brass, accentColor: pal.woodDark
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_treb_wood_main) matByName.mat_treb_wood_main.color.set(p.woodMain);
        if (matByName.mat_treb_wood_dark) matByName.mat_treb_wood_dark.color.set(p.woodDark);
        if (matByName.mat_treb_winch_wood) matByName.mat_treb_winch_wood.color.set(p.woodDark);
        if (matByName.mat_treb_iron) matByName.mat_treb_iron.color.set(p.iron);
        if (matByName.mat_treb_brass) matByName.mat_treb_brass.color.set(p.brass);
        if (matByName.mat_treb_banner) matByName.mat_treb_banner.color.set(p.banner);
        if (matByName.mat_treb_ember) {
            matByName.mat_treb_ember.color.set(g);
            setDayEmissive(matByName.mat_treb_ember, g, 0.28);
            setNightEmissive(matByName.mat_treb_ember, g, 1.55);
        }
    });

    const baseGroup = markNamedPart(K.makeGroup('trebuchet_base_frame'));
    animGroup.add(baseGroup);

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamThick, L.beamThick, L.baseL, 0.028 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const skid = markNamedPart(makeMesh(`chassis_skid_${sgn > 0 ? 'l' : 'r'}`, skidGeo, matWoodMain));
        skid.position.set(sgn * L.frameHalfW, L.skidY, 0);
        baseGroup.add(skid);
    }
    skidGeo.dispose();

    const crossZs = [-1.46 * S, -0.52 * S, 0.44 * S, 1.46 * S];
    const crossGeoStd = bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2 + 0.34 * S, L.beamThick * 0.86, 0.16 * S, 0.024 * S, 2, 2.45));
    const crossGeoWide = bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2 + 0.86 * S, L.beamThick * 0.86, 0.18 * S, 0.024 * S, 2, 2.45));
    for (let i = 0; i < crossZs.length; i++) {
        const isOutrigger = i === 2;
        const beam = makeMesh(`chassis_crossbeam_${i + 1}`, isOutrigger ? crossGeoWide : crossGeoStd, matWoodDark);
        beam.position.set(0, L.skidY + 0.022 * S, crossZs[i]);
        baseGroup.add(beam);
    }
    crossGeoStd.dispose();
    crossGeoWide.dispose();

    const troughFloor = markNamedPart(makeMesh('launch_trough_floor', makeRoundedBox(0.54 * S, 0.08 * S, 2.74 * S, 0.018 * S, 2, 2.5), matWoodMain));
    troughFloor.position.set(0, L.skidY + 0.11 * S, -0.08 * S);
    baseGroup.add(troughFloor);

    const troughRailGeo = makeRoundedBox(0.08 * S, 0.11 * S, 2.70 * S, 0.016 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`launch_trough_rail_${sgn > 0 ? 'l' : 'r'}`, troughRailGeo, matWoodDark);
        rail.position.set(sgn * 0.25 * S, L.skidY + 0.17 * S, -0.08 * S);
        baseGroup.add(rail);
    }
    troughRailGeo.dispose();

    const trestleGroup = markNamedPart(K.makeGroup('trebuchet_trestle_tower'));
    animGroup.add(trestleGroup);

    const postH = L.axleY - L.skidY + 0.06 * S;
    const kingPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, postH, 0.19 * S, 0.026 * S, 2, 2.45, 0.88));
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.30 * S, 0.03 * S, 2, 2.5));
    const capStrapGeo = makeRoundedBox(0.26 * S, 0.06 * S, 0.33 * S, 0.014 * S, 1, 2.6);
    const gussetGeo = makeRoundedBox(0.05 * S, 0.34 * S, 0.38 * S, 0.012 * S, 1, 2.55);
    const boltGeo = makeRoundedBox(0.05 * S, 0.05 * S, 0.05 * S, 0.012 * S, 1, 2.6);
    const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.68 * S, 0.56 * S, 0.022 * S, 2, 2.45));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.frameHalfW;

        const kp = markNamedPart(makeMesh(`trestle_kingpost_${tag}`, kingPostGeo, matWoodMain));
        kp.position.set(px, L.skidY + postH * 0.5 - 0.02 * S, L.axleZ);
        trestleGroup.add(kp);

        makeStrutBetween(`trestle_strut_front_${tag}`, [px, L.skidY + 0.03 * S, L.axleZ + 1.06 * S], [px, L.axleY - 0.10 * S, L.axleZ + 0.03 * S], [0.088 * S, 0.072 * S], matWoodMain, { parent: trestleGroup, embed: 0.04 * S, radialSeg: 8 });
        makeStrutBetween(`trestle_strut_rear_${tag}`, [px, L.skidY + 0.03 * S, L.axleZ - 1.24 * S], [px, L.axleY - 0.10 * S, L.axleZ - 0.03 * S], [0.088 * S, 0.072 * S], matWoodMain, { parent: trestleGroup, embed: 0.04 * S, radialSeg: 8 });
        makeStrutBetween(`trestle_buttress_${tag}`, [sgn * (L.frameHalfW + 0.36 * S), L.skidY + 0.05 * S, L.axleZ + 0.10 * S], [px + sgn * 0.02 * S, L.skidY + postH * 0.62, L.axleZ + 0.02 * S], [0.072 * S, 0.060 * S], matWoodDark, { parent: trestleGroup, embed: 0.04 * S, radialSeg: 8 });

        const tieY = L.skidY + postH * 0.44;
        const tieBeam = makeMesh(`trestle_tiebeam_${tag}`, makeRoundedBox(0.14 * S, 0.13 * S, 1.38 * S, 0.02 * S, 2, 2.5), matWoodDark);
        tieBeam.position.set(px - sgn * 0.03 * S, tieY, L.axleZ - 0.06 * S);
        trestleGroup.add(tieBeam);

        const bearing = makeMesh(`axle_bearing_${tag}`, bearingGeo, matWoodDark);
        bearing.position.set(px, L.axleY, L.axleZ);
        trestleGroup.add(bearing);

        const capStrap = makeMesh(`axle_cap_iron_${tag}`, capStrapGeo, matIron);
        capStrap.position.set(px, L.axleY + 0.125 * S, L.axleZ);
        trestleGroup.add(capStrap);

        const gusset = makeMesh(`trestle_gusset_${tag}`, gussetGeo, matIron);
        gusset.position.set(px + sgn * 0.095 * S, L.axleY - 0.24 * S, L.axleZ);
        trestleGroup.add(gusset);

        for (const dz of [-0.11 * S, 0.11 * S]) {
            const bolt = makeMesh(`trestle_bolt_${tag}_${dz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(px + sgn * 0.12 * S, L.axleY - 0.24 * S, L.axleZ + dz);
            trestleGroup.add(bolt);
        }

        const shield = markNamedPart(makeMesh(`heraldic_mantlet_${tag}`, shieldGeo, matWoodDark));
        shield.position.set(px + sgn * 0.14 * S, L.skidY + 0.68 * S, L.axleZ - 0.04 * S);
        trestleGroup.add(shield);
        mountSurfaceDecal(`mantlet_crest_${tag}`, shield, matHeraldry, [0.44 * S, 0.54 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, parent: animGroup
        });
    }
    kingPostGeo.dispose();
    bearingGeo.dispose();
    capStrapGeo.dispose();
    gussetGeo.dispose();
    boltGeo.dispose();
    shieldGeo.dispose();

    const axleShaftGeo = makeLatheProfile([
        [0, -(L.frameHalfW + 0.24 * S)],
        [L.rAxle * 1.15, -(L.frameHalfW + 0.24 * S)],
        [L.rAxle * 1.15, -(L.frameHalfW + 0.14 * S)],
        [L.rAxle, -(L.frameHalfW + 0.14 * S)],
        [L.rAxle, L.frameHalfW + 0.14 * S],
        [L.rAxle * 1.15, L.frameHalfW + 0.14 * S],
        [L.rAxle * 1.15, L.frameHalfW + 0.24 * S],
        [0, L.frameHalfW + 0.24 * S]
    ], 14);
    const mainAxle = markNamedPart(makeMesh('main_axle_shaft', axleShaftGeo, matIron));
    mainAxle.rotation.z = -Math.PI * 0.5;
    mainAxle.position.set(0, L.axleY, L.axleZ);
    trestleGroup.add(mainAxle);
    axleShaftGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', animGroup, [0, L.axleY, L.axleZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 65] }
    }));
    const armTiltRad = THREE.MathUtils.degToRad(-28 + armCockRatio * 56);
    const armPoseOffset = makeOffsetGroup(barrelPitchPivot, 'arm_pose_offset', { rot: [armTiltRad, 0, 0] });

    const armBeamGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        [[0, 0, L.armShortLen + 0.06 * S], [0, 0, 0.08 * S], [0, 0, -0.75 * S], [0, 0, -L.armLongLen]],
        [0.105 * S, 0.125 * S, 0.092 * S, 0.056 * S],
        14, 10, { profile: 'rect', squareness: 0.72, normalHint: [0, 1, 0] }
    ));
    armPoseOffset.add(markNamedPart(makeMesh('trebuchet_throwing_arm', armBeamGeo, matWoodMain)));
    armBeamGeo.dispose();

    const collarGeo = makeRoundedBox(0.28 * S, 0.28 * S, 0.28 * S, 0.03 * S, 2, 2.5);
    armPoseOffset.add(makeMesh('arm_axle_collar', collarGeo, matIron));
    collarGeo.dispose();

    for (const [idx, bz, bw] of [[1, 0.44 * S, 0.22 * S], [2, -0.58 * S, 0.21 * S], [3, -1.36 * S, 0.17 * S], [4, -2.08 * S, 0.14 * S]]) {
        const band = makeMesh(`arm_iron_band_${idx}`, makeRoundedBox(bw, bw * 1.05, 0.09 * S, 0.014 * S, 1, 2.6), matIron);
        band.position.set(0, 0, bz);
        armPoseOffset.add(band);
    }

    const releasePin = makeMesh('arm_release_pin', makeTaperedTube(
        [[0, 0, -L.armLongLen + 0.06 * S], [0, 0.06 * S, -L.armLongLen - 0.16 * S]],
        [0.030 * S, 0.016 * S], 6, 8
    ), matIron);
    armPoseOffset.add(releasePin);

    const slingDropY = -0.58 * S;
    const slingZ = -L.armLongLen + 0.12 * S;
    for (const sgn of [-1, 1]) {
        const ropeGeo = makeTaperedTube([
            [sgn * 0.035 * S, -0.02 * S, -L.armLongLen + 0.04 * S],
            [sgn * 0.09 * S, slingDropY * 0.55, slingZ - 0.04 * S],
            [sgn * 0.14 * S, slingDropY, slingZ]
        ], 0.018 * S, 8, 6);
        armPoseOffset.add(makeMesh(`sling_rope_${sgn > 0 ? 'l' : 'r'}`, ropeGeo, matRope));
        ropeGeo.dispose();
    }
    const slingPouch = markNamedPart(makeMesh('sling_leather_pouch', makeRoundedBox(0.36 * S, 0.14 * S, 0.34 * S, 0.045 * S, 2, 2.3), matLeather));
    slingPouch.position.set(0, slingDropY - 0.03 * S, slingZ);
    armPoseOffset.add(slingPouch);

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.06, scaleY: 0.96, scaleZ: 1.02, seed: 41 })));
    const loadedBoulder = markNamedPart(makeMesh('sling_loaded_boulder', boulderGeo, matStone));
    loadedBoulder.position.set(0, slingDropY + 0.12 * S, slingZ);
    armPoseOffset.add(loadedBoulder);

    const cwPivot = markNamedPart(mountPivotAtLocal('counterweight_pivot', armPoseOffset, [0, 0, L.armShortLen], {
        role: 'pendulum_weight', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 75] }
    }));
    const cwPoseOffset = makeOffsetGroup(cwPivot, 'cw_pose_offset', { rot: [-armTiltRad, 0, 0] });

    const cwPinGeo = makeLatheProfile([[0, -0.26 * S], [0.052 * S, -0.26 * S], [0.052 * S, 0.26 * S], [0, 0.26 * S]], 10);
    const cwPin = makeMesh('cw_hinge_pin', cwPinGeo, matIron);
    cwPin.rotation.z = -Math.PI * 0.5;
    cwPoseOffset.add(cwPin);
    cwPinGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`cw_hanger_${tag}`, [sgn * 0.18 * S, 0, 0], [sgn * (L.cwW * 0.42), -L.cwDrop + 0.04 * S, 0], 0.045 * S, matWoodDark, { parent: cwPoseOffset, embed: 0.03 * S, radialSeg: 8 });
        const strap = makeMesh(`cw_iron_yoke_${tag}`, makeRoundedBox(0.06 * S, 0.24 * S, 0.14 * S, 0.014 * S, 1, 2.55), matIron);
        strap.position.set(sgn * 0.18 * S, -0.06 * S, 0);
        cwPoseOffset.add(strap);
    }

    const cwCenterY = -L.cwDrop - L.cwH * 0.46;
    const cwBody = markNamedPart(makeMesh('counterweight_chest', bakeConvexEdgeHighlight(makeRoundedBox(L.cwW, L.cwH, L.cwD, 0.045 * S, 2, 2.45, 0.78)), matWoodMain));
    cwBody.position.set(0, cwCenterY, 0);
    cwPoseOffset.add(cwBody);

    const cwTopStrap = makeMesh('cw_strap_top', makeRoundedBox(L.cwW * 0.84, 0.09 * S, L.cwD * 0.84, 0.018 * S, 1, 2.55), matIron);
    cwTopStrap.position.set(0, cwCenterY + L.cwH * 0.34, 0);
    const cwBotStrap = makeMesh('cw_strap_bot', makeRoundedBox(L.cwW * 1.03, 0.10 * S, L.cwD * 1.03, 0.018 * S, 1, 2.55), matIron);
    cwBotStrap.position.set(0, cwCenterY - L.cwH * 0.34, 0);
    cwPoseOffset.add(cwTopStrap, cwBotStrap);

    for (const [bi, bx, bz, sc] of [[1, -0.14 * S, 0.08 * S, 0.82], [2, 0.15 * S, -0.06 * S, 0.76], [3, 0, -0.14 * S, 0.72], [4, 0.04 * S, 0.14 * S, 0.68]]) {
        const rock = makeMesh(`cw_ballast_stone_${bi}`, boulderGeo, matStone);
        rock.scale.setScalar(sc);
        rock.position.set(bx, cwCenterY + L.cwH * 0.50, bz);
        rock.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
        cwPoseOffset.add(rock);
    }

    const winchPostGeo = makeRoundedBox(0.14 * S, 0.52 * S, 0.18 * S, 0.022 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const wp = makeMesh(`winch_cheek_${sgn > 0 ? 'l' : 'r'}`, winchPostGeo, matWoodDark);
        wp.position.set(sgn * (L.frameHalfW - 0.02 * S), L.skidY + 0.24 * S, L.winchZ);
        baseGroup.add(wp);
    }
    winchPostGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.winchY, L.winchZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumHalfW = L.frameHalfW + 0.14 * S;
    const drumGeo = makeLatheProfile([
        [0, -drumHalfW], [L.rWinch * 0.65, -drumHalfW], [L.rWinch * 0.65, -(L.frameHalfW - 0.12 * S)],
        [L.rWinch, -(L.frameHalfW - 0.12 * S)], [L.rWinch, L.frameHalfW - 0.12 * S],
        [L.rWinch * 0.65, L.frameHalfW - 0.12 * S], [L.rWinch * 0.65, drumHalfW], [0, drumHalfW]
    ], 14);
    const winchDrum = markNamedPart(makeMesh('winch_drum_shaft', drumGeo, matWinchWood));
    winchDrum.rotation.z = -Math.PI * 0.5;
    gearPivot.add(winchDrum);
    drumGeo.dispose();

    const coilGeo = makeLatheProfile([
        [L.rWinch * 0.95, -0.34 * S], [L.rWinch * 1.24, -0.32 * S],
        [L.rWinch * 1.28, 0], [L.rWinch * 1.24, 0.32 * S], [L.rWinch * 0.95, 0.34 * S]
    ], 14);
    const winchRope = makeMesh('winch_rope_coil', coilGeo, matRope);
    winchRope.rotation.z = -Math.PI * 0.5;
    gearPivot.add(winchRope);
    coilGeo.dispose();

    const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rWinch * 1.65, L.rWinch * 1.28, 0.44), 0.07 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    const ratchetGear = markNamedPart(makeMesh('winch_ratchet_gear', ratchetGeo, matBrass));
    ratchetGear.position.set(-(L.frameHalfW - 0.14 * S), 0, 0);
    gearPivot.add(ratchetGear);
    ratchetGeo.dispose();

    const spokeGeo = makeRoundedBox(0.055 * S, 0.56 * S, 0.055 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
            const sp = makeMesh(`winch_handspike_${sgn > 0 ? 'l' : 'r'}_${k + 1}`, spokeGeo, matWoodMain);
            sp.position.set(sgn * (L.frameHalfW + 0.10 * S), 0, 0);
            sp.rotation.x = k * Math.PI * 0.5;
            gearPivot.add(sp);
        }
    }
    spokeGeo.dispose();

    const pawl = makeMesh('winch_iron_pawl', makeRoundedBox(0.06 * S, 0.05 * S, 0.22 * S, 0.01 * S, 1, 2.5), matIron);
    pawl.position.set(-(L.frameHalfW - 0.14 * S), L.winchY + 0.19 * S, L.winchZ + 0.08 * S);
    pawl.rotation.x = 0.28;
    baseGroup.add(pawl);

    if (hasSiegeKit) {
        const tireGeo = makeLatheProfile([
            [L.rWheel * 0.80, -L.wheelThick * 0.5], [L.rWheel, -L.wheelThick * 0.5],
            [L.rWheel, L.wheelThick * 0.5], [L.rWheel * 0.80, L.wheelThick * 0.5],
            [L.rWheel * 0.80, -L.wheelThick * 0.5]
        ], 16);
        const rimWoodGeo = makeLatheProfile([
            [L.rWheel * 0.64, -L.wheelThick * 0.44], [L.rWheel * 0.82, -L.wheelThick * 0.44],
            [L.rWheel * 0.82, L.wheelThick * 0.44], [L.rWheel * 0.64, L.wheelThick * 0.44],
            [L.rWheel * 0.64, -L.wheelThick * 0.44]
        ], 16);
        const hubGeo = makeLatheProfile([
            [0, -L.wheelThick * 0.72], [0.095 * S, -L.wheelThick * 0.72],
            [0.095 * S, L.wheelThick * 0.72], [0, L.wheelThick * 0.72]
        ], 12);
        const wheelSpokeGeo = makeRoundedBox(0.05 * S, L.rWheel * 1.48, 0.06 * S, 0.012 * S, 1, 2.5);

        const wheelAxleZs = [1.22 * S, -1.04 * S];
        for (let ai = 0; ai < wheelAxleZs.length; ai++) {
            const wz = wheelAxleZs[ai];
            const axleBar = makeMesh(`wheel_axle_${ai === 0 ? 'front' : 'rear'}`, makeRoundedBox(L.frameHalfW * 2 + 0.54 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matIron);
            axleBar.position.set(0, L.rWheel, wz);
            baseGroup.add(axleBar);

            for (const sgn of [-1, 1]) {
                const wTag = `${ai === 0 ? 'f' : 'r'}${sgn > 0 ? 'l' : 'r'}`;
                const wx = sgn * (L.frameHalfW + 0.21 * S);
                const wGrp = markNamedPart(K.makeGroup(`siege_wheel_${wTag}`));
                wGrp.position.set(wx, L.rWheel, wz);

                const tire = makeMesh(`wheel_tire_${wTag}`, tireGeo, matIron);
                tire.rotation.z = -Math.PI * 0.5;
                const woodRim = makeMesh(`wheel_rim_${wTag}`, rimWoodGeo, matWoodDark);
                woodRim.rotation.z = -Math.PI * 0.5;
                const hub = makeMesh(`wheel_hub_${wTag}`, hubGeo, matBrass);
                hub.rotation.z = -Math.PI * 0.5;
                wGrp.add(tire, woodRim, hub);

                for (let k = 0; k < 3; k++) {
                    const wsp = makeMesh(`wheel_spoke_${wTag}_${k + 1}`, wheelSpokeGeo, matWoodMain);
                    wsp.rotation.x = (k * Math.PI) / 3;
                    wGrp.add(wsp);
                }
                baseGroup.add(wGrp);
            }
        }
        tireGeo.dispose();
        rimWoodGeo.dispose();
        hubGeo.dispose();
        wheelSpokeGeo.dispose();

        const rackBase = markNamedPart(makeMesh('ammo_rack_plinth', makeRoundedBox(0.92 * S, 0.12 * S, 0.44 * S, 0.022 * S, 2, 2.5), matWoodDark));
        rackBase.position.set(0, L.skidY + 0.04 * S, -1.68 * S);
        baseGroup.add(rackBase);
        for (const [si, sx, sy, sz] of [[1, -0.24 * S, 0.24 * S, -1.68 * S], [2, 0.24 * S, 0.24 * S, -1.68 * S], [3, 0, 0.44 * S, -1.68 * S]]) {
            const spBoulder = makeMesh(`spare_boulder_${si}`, boulderGeo, matStone);
            spBoulder.scale.setScalar(0.84);
            spBoulder.position.set(sx, L.skidY + sy, sz);
            spBoulder.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
            baseGroup.add(spBoulder);
        }

        const poleX = L.frameHalfW + 0.12 * S;
        const poleZ = L.axleZ - 0.28 * S;
        const poleH = 1.25 * S;
        const bannerPole = markNamedPart(makeMesh('siege_banner_pole', makeTaperedTube([[poleX, L.axleY - 0.52 * S, poleZ], [poleX, L.axleY + poleH, poleZ]], [0.036 * S, 0.024 * S], 8, 8), matWoodDark));
        trestleGroup.add(bannerPole);
        const poleFinial = makeMesh('banner_pole_finial', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
        poleFinial.position.set(poleX, L.axleY + poleH + 0.04 * S, poleZ);
        trestleGroup.add(poleFinial);

        const pennantGeo = makeSubdividedSheet(0.58 * S, 0.34 * S, 0.016 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.65,
            curveZ: 0.06 * S, pleatAmp: 0.028 * S, pleatCount: 2, centered: true
        });
        const pennant = markNamedPart(makeMesh('siege_pennant_flag', pennantGeo, matBanner, false));
        pennant.rotation.y = Math.PI * 0.5;
        pennant.position.set(poleX + 0.02 * S, L.axleY + poleH - 0.22 * S, poleZ - 0.30 * S);
        trestleGroup.add(pennant);
        pennantGeo.dispose();

        const brX = -(L.frameHalfW + 0.04 * S);
        const brZ = 1.44 * S;
        const brPost = makeMesh('brazier_iron_post', makeTaperedTube([[brX, L.skidY + 0.02 * S, brZ], [brX, L.skidY + 0.86 * S, brZ]], [0.042 * S, 0.032 * S], 8, 8), matIron);
        const brBowlGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0.02 * S], [0.18 * S, 0.16 * S],
            [0.20 * S, 0.22 * S], [0.16 * S, 0.22 * S], [0.12 * S, 0.06 * S], [0, 0.06 * S]
        ], 12);
        const brBowl = markNamedPart(makeMesh('brazier_iron_basket', brBowlGeo, matIron));
        brBowl.position.set(brX, L.skidY + 0.82 * S, brZ);
        const brEmbers = markNamedPart(makeMesh('brazier_ember_core', makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleY: 0.72 }), matEmber, false));
        brEmbers.position.set(brX, L.skidY + 0.99 * S, brZ);
        baseGroup.add(brPost, brBowl, brEmbers);
        brBowlGeo.dispose();
    }

    boulderGeo.dispose();

    addSocket('turret_muzzle', armPoseOffset, [0, 0.12 * S, -L.armLongLen], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });
    addSocket('slot_1', animGroup, [0, L.skidY + 0.22 * S, -1.68 * S], [0, 0, 0], { accepts: ['projectile', 'prop_small'] });
    addSocket('wall_mount', animGroup, [L.frameHalfW + 0.18 * S, L.skidY + 0.95 * S, L.axleZ], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_trebuchet_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(trestleGroup, { name: 'col_trebuchet_trestle', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(armPoseOffset, { name: 'col_trebuchet_arm', type: 'box', parentNode: armPoseOffset, layer: 'mechanism' });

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