// Asset: counterweight_trebuchet | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'counterweight_trebuchet',
    name: 'Counterweight Trebuchet',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['siege_artillery', 'rotary_machinery', 'projectile_launcher', 'night_lantern'],
    sceneTags: ['trebuchet', 'siege', 'medieval', 'catapult', 'turret', 'defense', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_oak', options: ['royal_oak', 'iron_siege', 'crimson_crusade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armLength: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.6, step: 0.3 },
        hasSiegeShieldAndAmmo: { type: 'boolean', group: 'structure', default: true },
        cockedState: { type: 'select', group: 'state', default: 'armed', options: ['armed', 'launched'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Oak Armed', values: { colorway: 'royal_oak', accentColor: '', armLength: 4.0, hasSiegeShieldAndAmmo: true, cockedState: 'armed', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Light Siege', values: { colorway: 'iron_siege', accentColor: '', armLength: 3.4, hasSiegeShieldAndAmmo: false, cockedState: 'armed', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Warwolf', values: { colorway: 'crimson_crusade', accentColor: '', armLength: 4.6, hasSiegeShieldAndAmmo: true, cockedState: 'armed', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Siege Barrage', values: { colorway: 'royal_oak', accentColor: '#FF9E2C', armLength: 4.3, hasSiegeShieldAndAmmo: true, cockedState: 'launched', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Launched Frame', values: { colorway: 'iron_siege', accentColor: '#FF9E2C', armLength: 4.3, hasSiegeShieldAndAmmo: false, cockedState: 'launched', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medieval_battering_ram', 'medieval_siege_tower', 'stone_castle_gatehouse', 'medieval_ammo_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_oak', 'iron_siege', 'crimson_crusade'], 'royal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armLength = clamp(options.armLength, 3.4, 4.6, 4.0);
    const hasSiegeShieldAndAmmo = options.hasSiegeShieldAndAmmo !== undefined ? Boolean(options.hasSiegeShieldAndAmmo) : true;
    const cockedState = pick(options.cockedState, ['armed', 'launched'], 'armed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, armLength, hasSiegeShieldAndAmmo, cockedState, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_oak: { wood: '#9C6B3F', woodDark: '#6A4424', iron: '#3A414A', brass: '#D4A24C', cloth: '#2F6FD6', stone: '#7C8490', glow: '#FF9E2C' },
        iron_siege: { wood: '#7C5A3C', woodDark: '#4E3724', iron: '#313740', brass: '#B8C4D0', cloth: '#4A5568', stone: '#6E7580', glow: '#FF7A29' },
        crimson_crusade: { wood: '#8E5B34', woodDark: '#5B361D', iron: '#363B44', brass: '#E0AE48', cloth: '#C93B4B', stone: '#7A808A', glow: '#FFAE34' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const armPitchRad = cockedState === 'launched' ? 0.44 : -0.38;

    const L = strictLayout({
        S,
        baseL: 4.10 * S,
        skidHalfX: 0.86 * S,
        outriggerHalfX: 1.24 * S,
        skidW: 0.24 * S,
        skidH: 0.24 * S,
        troughW: 0.54 * S,
        axleY: 2.52 * S,
        axleZ: 0.46 * S,
        rAxle: 0.085 * S,
        armFrontLen: 0.86 * S,
        armRearLen: (armLength - 0.86) * S,
        cwDrop: 0.62 * S,
        cwW: 0.96 * S,
        cwH: 0.72 * S,
        cwD: 0.78 * S,
        winchY: 0.56 * S,
        winchZ: -1.62 * S,
        rDrum: 0.14 * S,
        rWheel: 0.38 * S,
        rGear: 0.24 * S,
        rBoulder: 0.22 * S,
        armPitchRad,
        hasSiegeShieldAndAmmo: hasSiegeShieldAndAmmo ? 1 : 0
    });

    const matWood = makeMat('mat_treb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_treb_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodRadial = makeMat('mat_treb_wood_radial', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, aoAxis: 'radial_x'
    });
    const matIron = makeMat('mat_treb_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIronRadial = makeMat('mat_treb_iron_radial', 'metal_hardware', {
        color: pal.iron, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_treb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matStone = makeMat('mat_treb_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02
    });
    const matRope = makeMat('mat_treb_rope', 'secondary_trim', {
        color: '#C7A97B', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket', aoAxis: 'radial_x'
    });
    const matLeather = makeMat('mat_treb_leather', 'secondary_trim', {
        color: '#5A3A22', roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_treb_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_treb_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_treb_wood) matByName.mat_treb_wood.color.set(p.wood);
        if (matByName.mat_treb_wood_radial) matByName.mat_treb_wood_radial.color.set(p.wood);
        if (matByName.mat_treb_wood_dark) matByName.mat_treb_wood_dark.color.set(p.woodDark);
        if (matByName.mat_treb_iron) matByName.mat_treb_iron.color.set(p.iron);
        if (matByName.mat_treb_iron_radial) matByName.mat_treb_iron_radial.color.set(p.iron);
        if (matByName.mat_treb_brass) matByName.mat_treb_brass.color.set(p.brass);
        if (matByName.mat_treb_cloth) matByName.mat_treb_cloth.color.set(p.cloth);
        if (matByName.mat_treb_stone) matByName.mat_treb_stone.color.set(p.stone);
        if (matByName.mat_treb_lantern_glow) {
            matByName.mat_treb_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_treb_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_treb_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary Timber Skid Base & Ground Anchor Blocks
    const baseGroup = markNamedPart(new THREE.Group());
    baseGroup.name = 'treb_base_frame';
    animGroup.add(baseGroup);

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.baseL, 0.032 * S, 2, 2.45));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.05 * S, L.skidH + 0.04 * S, 0.24 * S, 0.02 * S, 1, 2.55));
    const padGeo = makeRoundedBox(0.36 * S, 0.12 * S, 0.44 * S, 0.025 * S, 1, 2.5);
    const rivetGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`treb_skid_${tag}`, skidGeo, matWood));
        skid.position.set(sgn * L.skidHalfX, L.skidH * 0.5 + 0.04 * S, 0);
        baseGroup.add(skid);

        for (const [zi, zPos] of [-1.72 * S, 0.46 * S, 1.72 * S].entries()) {
            const pad = makeMesh(`treb_ground_pad_${tag}_${zi + 1}`, padGeo, matStone);
            pad.position.set(sgn * L.skidHalfX, 0.06 * S, zPos);
            baseGroup.add(pad);
        }

        for (const [bi, zPos] of [-1.84 * S, 1.84 * S].entries()) {
            const cap = makeMesh(`treb_skid_bracket_${tag}_${bi + 1}`, bracketGeo, matIron);
            cap.position.set(sgn * L.skidHalfX, L.skidH * 0.5 + 0.04 * S, zPos);
            baseGroup.add(cap);
            const bolt = makeMesh(`treb_skid_bolt_${tag}_${bi + 1}`, rivetGeo, matBrass);
            bolt.position.set(sgn * (L.skidHalfX + L.skidW * 0.5 + 0.024 * S), L.skidH * 0.5 + 0.04 * S, zPos);
            baseGroup.add(bolt);
        }
    }
    skidGeo.dispose();
    bracketGeo.dispose();
    padGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidHalfX * 2 + 0.36 * S, 0.18 * S, 0.22 * S, 0.026 * S, 2, 2.5));
    const outriggerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outriggerHalfX * 2 + 0.26 * S, 0.20 * S, 0.26 * S, 0.03 * S, 2, 2.5));
    for (const [ci, zPos] of [-1.78 * S, -0.74 * S, 1.68 * S].entries()) {
        const cross = makeMesh(`treb_crossbeam_${ci + 1}`, crossGeo, matWoodDark);
        cross.position.set(0, 0.19 * S, zPos);
        baseGroup.add(cross);
    }
    const outriggerCross = markNamedPart(makeMesh('treb_outrigger_crossbeam', outriggerBeamGeo, matWoodDark));
    outriggerCross.position.set(0, 0.18 * S, L.axleZ);
    baseGroup.add(outriggerCross);
    crossGeo.dispose();
    outriggerBeamGeo.dispose();

    // Central Projectile Launch Trough
    const troughBed = markNamedPart(makeMesh('treb_sling_trough_bed', makeRoundedBox(L.troughW, 0.09 * S, L.baseL - 0.58 * S, 0.02 * S, 2, 2.5), matWoodDark));
    troughBed.position.set(0, 0.30 * S, -0.06 * S);
    baseGroup.add(troughBed);

    const railGeo = makeRoundedBox(0.08 * S, 0.16 * S, L.baseL - 0.54 * S, 0.018 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`treb_trough_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matWood);
        rail.position.set(sgn * (L.troughW * 0.5 + 0.025 * S), 0.37 * S, -0.06 * S);
        baseGroup.add(rail);
    }
    railGeo.dispose();

    // 2. Twin A-Frame Trestle Towers & Iron Trunnion Pillow Blocks
    const trestleGroup = markNamedPart(new THREE.Group());
    trestleGroup.name = 'treb_trestle_frame';
    animGroup.add(trestleGroup);

    const kingPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.axleY - 0.12 * S, 0.24 * S, 0.028 * S, 2, 2.45));
    const trunnionCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, 0.36 * S, 0.03 * S, 2, 2.5));
    const collarRingGeo = makeLatheProfile([[0, -0.06 * S], [0.15 * S, -0.06 * S], [0.15 * S, 0.06 * S], [0, 0.06 * S]], 12);
    collarRingGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn * L.skidHalfX;

        const king = markNamedPart(makeMesh(`treb_king_post_${tag}`, kingPostGeo, matWood));
        king.position.set(tx, (L.axleY + 0.12 * S) * 0.5, L.axleZ);
        trestleGroup.add(king);

        makeStrutBetween(`treb_brace_front_${tag}`, [tx, 0.22 * S, 1.72 * S], [tx, L.axleY - 0.16 * S, L.axleZ + 0.06 * S], 0.095 * S, matWood, { parent: trestleGroup, embed: 0.08 * S });
        makeStrutBetween(`treb_brace_rear_${tag}`, [tx, 0.22 * S, -1.26 * S], [tx, L.axleY - 0.16 * S, L.axleZ - 0.06 * S], 0.095 * S, matWood, { parent: trestleGroup, embed: 0.08 * S });
        makeStrutBetween(`treb_buttress_${tag}`, [sgn * L.outriggerHalfX, 0.20 * S, L.axleZ], [tx, L.axleY - 0.38 * S, L.axleZ], 0.082 * S, matWoodDark, { parent: trestleGroup, embed: 0.08 * S });

        const cap = makeMesh(`treb_trunnion_cap_${tag}`, trunnionCapGeo, matIron);
        cap.position.set(tx, L.axleY, L.axleZ);
        trestleGroup.add(cap);

        const collar = makeMesh(`treb_trunnion_collar_${tag}`, collarRingGeo, matBrass);
        collar.position.set(sgn * (L.skidHalfX - 0.14 * S), L.axleY, L.axleZ);
        trestleGroup.add(collar);

        for (const dz of [-0.11 * S, 0.11 * S]) {
            const stud = makeMesh(`treb_trunnion_stud_${tag}_${dz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            stud.position.set(tx + sgn * 0.145 * S, L.axleY + 0.08 * S, L.axleZ + dz);
            trestleGroup.add(stud);
        }
    }
    kingPostGeo.dispose();
    trunnionCapGeo.dispose();
    collarRingGeo.dispose();

    const mainAxleGeo = makeLatheProfile([[0, -(L.skidHalfX + 0.22 * S)], [L.rAxle, -(L.skidHalfX + 0.22 * S)], [L.rAxle, L.skidHalfX + 0.22 * S], [0, L.skidHalfX + 0.22 * S]], 14);
    mainAxleGeo.rotateZ(Math.PI * 0.5);
    const mainAxle = markNamedPart(makeMesh('treb_main_axle', mainAxleGeo, matIron));
    mainAxle.position.set(0, L.axleY, L.axleZ);
    trestleGroup.add(mainAxle);
    mainAxleGeo.dispose();

    // 3. Articulated Throwing Arm (barrel_pitch_pivot -> armOffset)
    const armPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', animGroup, [0, L.axleY, L.axleZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-50, 45] }
    }));
    const armOffset = makeOffsetGroup(armPivot, 'arm_pitch_offset', { rot: [L.armPitchRad, 0, 0] });

    const armTotalLen = L.armFrontLen + L.armRearLen;
    const armBeamGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        [[0, 0, L.armFrontLen + 0.08 * S], [0, 0, 0], [0, 0, -L.armRearLen * 0.5], [0, 0, -L.armRearLen]],
        [0.14 * S, 0.135 * S, 0.095 * S, 0.058 * S],
        { tubularSeg: 14, radialSeg: 8, profile: 'rect', squareness: 0.78, capEnds: true }
    ));
    const armBeam = markNamedPart(makeMesh('treb_throwing_arm', armBeamGeo, matWood));
    armOffset.add(armBeam);
    armBeamGeo.dispose();

    const armHub = makeMesh('treb_arm_trunnion_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.42 * S, 0.03 * S, 2, 2.5)), matIron);
    armOffset.add(armHub);

    for (const [bi, zOff, rBand] of [[1, 0.52 * S, 0.155 * S], [2, -0.68 * S, 0.125 * S], [3, -1.65 * S, 0.098 * S], [4, -L.armRearLen + 0.16 * S, 0.072 * S]]) {
        const band = makeMesh(`treb_arm_band_${bi}`, makeRoundedBox(rBand * 2, rBand * 2, 0.11 * S, 0.018 * S, 1, 2.55), matIron);
        band.position.set(0, 0, zOff);
        armOffset.add(band);
    }

    // Forged Release Pin & Leather Sling Pouch at Rear Tip
    const pinPts = [
        [0, 0, -L.armRearLen + 0.02 * S],
        [0, 0.03 * S, -L.armRearLen - 0.12 * S],
        [0, 0.12 * S, -L.armRearLen - 0.19 * S]
    ];
    const releasePin = markNamedPart(makeMesh('treb_release_pin', makeTaperedTube(pinPts, [0.024 * S, 0.018 * S, 0.010 * S], { tubularSeg: 8, radialSeg: 6, capEnds: true }), matBrass));
    armOffset.add(releasePin);

    const slingDropY = cockedState === 'launched' ? -0.58 * S : -0.46 * S;
    const slingBackZ = -L.armRearLen - 0.24 * S;
    for (const sgn of [-1, 1]) {
        const cordPts = [
            [sgn * 0.03 * S, -0.02 * S, -L.armRearLen + 0.04 * S],
            [sgn * 0.11 * S, slingDropY * 0.52, slingBackZ + 0.10 * S],
            [sgn * 0.14 * S, slingDropY, slingBackZ]
        ];
        const cord = makeMesh(`treb_sling_cord_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(cordPts, 0.014 * S, { tubularSeg: 8, radialSeg: 6, capEnds: true }), matRope);
        armOffset.add(cord);
    }
    const slingPouch = markNamedPart(makeMesh('treb_sling_pouch', makeRoundedBox(0.32 * S, 0.10 * S, 0.26 * S, 0.03 * S, 2, 2.3), matLeather));
    slingPouch.position.set(0, slingDropY - 0.02 * S, slingBackZ);
    armOffset.add(slingPouch);

    if (cockedState === 'armed') {
        const loadedBoulder = markNamedPart(makeMesh('treb_loaded_boulder', makeFaceted(makeSmoothBlob(L.rBoulder * 0.88, { wSeg: 9, hSeg: 7, amp: 0.11, seed: 41 })), matStone));
        loadedBoulder.position.set(0, slingDropY + L.rBoulder * 0.72, slingBackZ);
        armOffset.add(loadedBoulder);
    }

    // 4. Hinged Hanging Counterweight Hopper (counterweight_pivot -> cwOffset)
    const cwPivot = markNamedPart(mountPivotAtLocal('counterweight_pivot', armOffset, [0, 0, L.armFrontLen], {
        role: 'pendulum_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 55] }
    }));
    const cwOffset = makeOffsetGroup(cwPivot, 'counterweight_offset', { rot: [-L.armPitchRad, 0, 0] });

    const cwPinGeo = makeLatheProfile([[0, -0.26 * S], [0.055 * S, -0.26 * S], [0.055 * S, 0.26 * S], [0, 0.26 * S]], 10);
    cwPinGeo.rotateZ(Math.PI * 0.5);
    cwOffset.add(makeMesh('treb_cw_hinge_pin', cwPinGeo, matBrass));
    cwPinGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`treb_cw_hanger_${tag}`, [sgn * 0.20 * S, 0, 0], [sgn * (L.cwW * 0.42), -L.cwDrop, 0], 0.042 * S, matIron, { parent: cwOffset, embed: 0.04 * S });
        const yoke = makeMesh(`treb_cw_yoke_${tag}`, makeRoundedBox(0.10 * S, 0.14 * S, 0.16 * S, 0.02 * S, 1, 2.5), matIron);
        yoke.position.set(sgn * 0.20 * S, 0, 0);
        cwOffset.add(yoke);
    }

    const cwCenterY = -L.cwDrop - L.cwH * 0.46;
    const cwBox = markNamedPart(makeMesh('treb_counterweight_box', bakeConvexEdgeHighlight(makeRoundedBox(L.cwW, L.cwH, L.cwD, 0.04 * S, 2, 2.45, 0.84)), matWood));
    cwBox.position.set(0, cwCenterY, 0);
    cwOffset.add(cwBox);

    const cwTopLip = makeMesh('treb_cw_top_rim', makeRoundedBox(L.cwW * 0.88 + 0.06 * S, 0.10 * S, L.cwD * 0.88 + 0.06 * S, 0.022 * S, 2, 2.5), matIron);
    cwTopLip.position.set(0, -L.cwDrop - 0.04 * S, 0);
    cwOffset.add(cwTopLip);

    const cwBotBand = makeMesh('treb_cw_bot_band', makeRoundedBox(L.cwW + 0.05 * S, 0.11 * S, L.cwD + 0.05 * S, 0.022 * S, 2, 2.5), matIron);
    cwBotBand.position.set(0, cwCenterY - L.cwH * 0.36, 0);
    cwOffset.add(cwBotBand);

    // Ballast Stones Heaped Inside Counterweight Hopper
    for (const [si, sx, sz, sr] of [
        [1, -0.22 * S, 0.10 * S, 0.20 * S],
        [2, 0.20 * S, 0.08 * S, 0.21 * S],
        [3, 0.02 * S, -0.14 * S, 0.22 * S],
        [4, -0.02 * S, 0.14 * S, 0.17 * S]
    ]) {
        const ballast = makeMesh(`treb_cw_ballast_${si}`, makeFaceted(makeSmoothBlob(sr, { wSeg: 8, hSeg: 6, amp: 0.14, scaleY: 0.82, seed: 100 + si * 17 })), matStone);
        ballast.position.set(sx, -L.cwDrop + 0.04 * S + (si === 3 ? 0.04 * S : 0), sz);
        ballast.rotation.set(rand() * 0.4, rand() * 3.14, rand() * 0.4);
        cwOffset.add(ballast);
    }

    const heraldryMat = makeCanvasDecal('mat_treb_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('treb_cw_crest', cwBox, heraldryMat, [0.46 * S, 0.46 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: cwOffset
    });

    // 5. Rear Windlass Winch (rotor_pivot) & Ratchet Gear (gear_pivot)
    const winchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 0.22 * S, 0.024 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const wp = makeMesh(`treb_winch_post_${sgn > 0 ? 'l' : 'r'}`, winchPostGeo, matWoodDark);
        wp.position.set(sgn * L.skidHalfX, 0.44 * S, L.winchZ);
        animGroup.add(wp);
    }
    winchPostGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.winchY, L.winchZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 8, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumGeo = makeLatheProfile([
        [0, -(L.skidHalfX + 0.24 * S)],
        [0.08 * S, -(L.skidHalfX + 0.24 * S)],
        [0.08 * S, -0.66 * S],
        [L.rDrum, -0.62 * S],
        [L.rDrum * 1.12, -0.30 * S],
        [L.rDrum * 1.16, 0],
        [L.rDrum * 1.12, 0.30 * S],
        [L.rDrum, 0.62 * S],
        [0.08 * S, 0.66 * S],
        [0.08 * S, L.skidHalfX + 0.24 * S],
        [0, L.skidHalfX + 0.24 * S]
    ], 14);
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('treb_winch_drum', drumGeo, matRope)));
    drumGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.036 * S, 8, 18);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    const spokeGeo = makeRoundedBox(0.045 * S, L.rWheel * 2.15, 0.045 * S, 0.01 * S, 1, 2.55);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.skidHalfX + 0.18 * S);
        const rim = makeMesh(`treb_winch_rim_${tag}`, wheelRimGeo, matWoodRadial);
        rim.position.set(wx, 0, 0);
        rotorPivot.add(rim);
        for (let sp = 0; sp < 2; sp++) {
            const spoke = makeMesh(`treb_winch_spoke_${tag}_${sp + 1}`, spokeGeo, matWoodRadial);
            spoke.position.set(wx, 0, 0);
            spoke.rotation.x = sp * Math.PI * 0.5;
            rotorPivot.add(spoke);
        }
    }
    wheelRimGeo.dispose();
    spokeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.skidHalfX - 0.15 * S, L.winchY, L.winchZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 8, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.44), 0.065 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('treb_ratchet_gear', cogGeo, matIronRadial)));
    cogGeo.dispose();

    const pawl = makeMesh('treb_ratchet_pawl', makeRoundedBox(0.06 * S, 0.07 * S, 0.24 * S, 0.012 * S, 1, 2.5), matBrass);
    pawl.position.set(L.skidHalfX - 0.15 * S, L.winchY + L.rGear + 0.02 * S, L.winchZ + 0.12 * S);
    pawl.rotation.x = 0.28;
    animGroup.add(pawl);

    // Rear Trigger Lantern Post (always present for localized Night Mode glow)
    const lanternPostX = -L.skidHalfX - 0.02 * S;
    const lanternPostZ = L.winchZ - 0.22 * S;
    makeStrutBetween('treb_lantern_post', [lanternPostX, 0.22 * S, lanternPostZ], [lanternPostX, 1.38 * S, lanternPostZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('treb_lantern_arm', [lanternPostX, 1.36 * S, lanternPostZ], [lanternPostX - 0.24 * S, 1.36 * S, lanternPostZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('treb_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 0.09 * S], [0, 0.11 * S]], 8), matBrass);
    lanternCap.position.set(lanternPostX - 0.22 * S, 1.24 * S, lanternPostZ);
    const lanternCore = markNamedPart(makeMesh('treb_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.4), matGlow, false));
    lanternCore.position.set(lanternPostX - 0.22 * S, 1.14 * S, lanternPostZ);
    const lanternBase = makeMesh('treb_lantern_base', makeRoundedBox(0.16 * S, 0.04 * S, 0.16 * S, 0.01 * S, 1, 2.5), matIron);
    lanternBase.position.set(lanternPostX - 0.22 * S, 1.03 * S, lanternPostZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // 6. Hero Asymmetric Siege Shield, Ammo Crib & Faction Pennant
    if (hasSiegeShieldAndAmmo) {
        // Left-front asymmetric Pavise Siege Mantlet
        const shieldX = L.skidHalfX + 0.36 * S;
        const shieldZ = 1.48 * S;
        const shieldBoard = markNamedPart(makeMesh('treb_siege_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 1.38 * S, 0.11 * S, 0.03 * S, 2, 2.45)), matWood));
        shieldBoard.position.set(shieldX, 0.78 * S, shieldZ);
        shieldBoard.rotation.set(-0.14, 0.16, 0);
        animGroup.add(shieldBoard);

        makeStrutBetween('treb_shield_brace_1', [L.skidHalfX, 0.22 * S, 1.10 * S], [shieldX - 0.14 * S, 0.96 * S, shieldZ - 0.06 * S], 0.045 * S, matWoodDark, { parent: animGroup, embed: 0.05 * S });
        makeStrutBetween('treb_shield_brace_2', [L.skidHalfX, 0.22 * S, 1.56 * S], [shieldX + 0.14 * S, 0.44 * S, shieldZ - 0.04 * S], 0.045 * S, matWoodDark, { parent: animGroup, embed: 0.05 * S });

        mountSurfaceDecal('treb_shield_crest', shieldBoard, heraldryMat, [0.58 * S, 0.58 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });

        // Right-rear asymmetric Timber Ammo Crib & Stacked Stone Boulders
        const cribX = -L.skidHalfX - 0.46 * S;
        const cribZ = -0.78 * S;
        const cribBase = markNamedPart(makeMesh('treb_ammo_crib', makeRoundedBox(0.76 * S, 0.14 * S, 0.92 * S, 0.025 * S, 1, 2.5), matWoodDark));
        cribBase.position.set(cribX, 0.07 * S, cribZ);
        animGroup.add(cribBase);

        for (const [bi, bx, by, bz] of [
            [1, cribX - 0.14 * S, 0.30 * S, cribZ + 0.18 * S],
            [2, cribX + 0.15 * S, 0.30 * S, cribZ - 0.16 * S],
            [3, cribX - 0.04 * S, 0.54 * S, cribZ + 0.02 * S]
        ]) {
            const ammoRock = makeMesh(`treb_ammo_boulder_${bi}`, makeFaceted(makeSmoothBlob(L.rBoulder, { wSeg: 9, hSeg: 7, amp: 0.12, seed: 210 + bi * 23 })), matStone);
            ammoRock.position.set(bx, by, bz);
            ammoRock.rotation.set(rand() * 0.5, rand() * 3.14, rand() * 0.5);
            animGroup.add(ammoRock);
        }

        // Left A-frame Asymmetric Faction Pennant Mast (clear of throwing arm sweep)
        const mastX = L.skidHalfX + 0.14 * S;
        makeStrutBetween('treb_pennant_mast', [mastX, L.axleY - 0.22 * S, L.axleZ], [mastX, L.axleY + 1.18 * S, L.axleZ], 0.030 * S, matWoodDark, { parent: animGroup, embed: 0.05 * S });
        const finial = makeMesh('treb_pennant_finial', new THREE.SphereGeometry(0.055 * S, 10, 8), matBrass);
        finial.position.set(mastX, L.axleY + 1.21 * S, L.axleZ);
        animGroup.add(finial);

        const flagGeo = makeSubdividedSheet(0.82 * S, 0.36 * S, 0.014 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.85, curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateY(Math.PI * 0.5);
        const pennant = markNamedPart(makeMesh('treb_faction_pennant', flagGeo, matCloth));
        pennant.receiveShadow = false;
        pennant.position.set(mastX, L.axleY + 1.12 * S, L.axleZ - 0.02 * S);
        animGroup.add(pennant);
        flagGeo.dispose();
    }
    rivetGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', armOffset, [0, slingDropY + 0.14 * S, slingBackZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('slot_1', animGroup, [0, 0.40 * S, -0.78 * S], [0, 0, 0], { accepts: ['projectile'] });

    addAutoCollider(baseGroup, { name: 'col_trebuchet_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(trestleGroup, { name: 'col_trebuchet_trestle', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(armOffset, { name: 'col_trebuchet_arm', type: 'box', parentNode: armOffset, layer: 'mechanism' });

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