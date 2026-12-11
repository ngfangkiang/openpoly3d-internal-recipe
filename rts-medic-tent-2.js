// Asset: rts_medic_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// RTS Field Medic Tent — vinyl_chibi miniature diorama with flared canvas roof, recessed triage vestibule,
// sandbag cover, optional arched exo-ribs, field generator, O2 rack, medical crates, and skinned flag.

export const meta = {
    id: 'rts_medic_tent',
    name: 'RTS Field Medic Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'healing_station'],
    sceneTags: ['rts', 'medic', 'tent', 'hospital', 'military', 'base', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_field', options: ['olive_field', 'desert_medevac', 'arctic_relief'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'pitched_canvas', options: ['pitched_canvas', 'reinforced_arch'] },
        hasFieldGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Field Triage',
            values: { colorway: 'olive_field', accentColor: '', footprintWidth: 4.4, roofStyle: 'pitched_canvas', hasFieldGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Aid Post',
            values: { colorway: 'olive_field', accentColor: '', footprintWidth: 3.8, roofStyle: 'pitched_canvas', hasFieldGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Fortified Medevac HQ',
            values: { colorway: 'desert_medevac', accentColor: '', footprintWidth: 5.0, roofStyle: 'reinforced_arch', hasFieldGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Field Clinic',
            values: { colorway: 'arctic_relief', accentColor: '#FF4B4B', footprintWidth: 4.4, roofStyle: 'reinforced_arch', hasFieldGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Reinforced Bare Ward',
            values: { colorway: 'desert_medevac', accentColor: '#FF9E2C', footprintWidth: 4.7, roofStyle: 'reinforced_arch', hasFieldGear: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_supply_depot', 'rts_command_bunker', 'rts_watch_tower', 'rts_ambulance_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_field', 'desert_medevac', 'arctic_relief'], 'olive_field');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofStyle = pick(options.roofStyle, ['pitched_canvas', 'reinforced_arch'], 'pitched_canvas');
    const hasFieldGear = options.hasFieldGear !== undefined ? Boolean(options.hasFieldGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasFieldGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_field: {
            canvas: '#5B6E4B', roof: '#4A5D3D', skirt: '#363E32', plinth: '#72787E',
            wood: '#8D623C', sandbag: '#B8A27A', steel: '#4B545E', crate: '#506445',
            cross: '#D63842', badgeBg: '#F4F1EA', glow: '#FFB347', beacon: '#FF4646'
        },
        desert_medevac: {
            canvas: '#C9B189', roof: '#B79C71', skirt: '#5E513F', plinth: '#9A8B74',
            wood: '#8A5E3B', sandbag: '#D4BE96', steel: '#4A4E54', crate: '#8E7B5B',
            cross: '#C9323B', badgeBg: '#F7F3EA', glow: '#FFAD42', beacon: '#FF5238'
        },
        arctic_relief: {
            canvas: '#DCE5EE', roof: '#C4D2DF', skirt: '#4A5766', plinth: '#8894A0',
            wood: '#7A5638', sandbag: '#B5C0C9', steel: '#3F4B58', crate: '#64798C',
            cross: '#D93440', badgeBg: '#FFFFFF', glow: '#FFE082', beacon: '#FF3B4E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_field;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const glowHex = pal.glow;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.22 * S,
        plinthD: 4.95 * S,
        wallW: footprintWidth * S,
        wallH: 2.15 * S,
        wallD: 3.35 * S,
        wallTaper: 0.92,
        roofW: (footprintWidth + 0.72) * S,
        roofD: 4.10 * S,
        pitchH: 1.52 * S,
        roofThick: 0.14 * S,
        roofSag: (roleProfile.roofSag ? Math.min(roleProfile.roofSag, 0.12) : 0.09) * S,
        rPole: 0.052 * S,
        rFlap: 0.11 * S,
        rTank: 0.13 * S,
        rBeacon: 0.11 * S
    });

    const matPlinth = makeMat('mat_tent_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02 });
    const matCanvas = makeMat('mat_tent_canvas', 'primary_surface', { color: pal.canvas, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_tent_roof', 'cloth_accent', { color: pal.roof, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matSkirt = makeMat('mat_tent_skirt', 'secondary_trim', { color: pal.skirt, roughness: 0.56, metalness: 0.04, microKind: 'rubber' });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matSandbag = makeMat('mat_tent_sandbag', 'cloth_accent', { color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth' });
    const matSteel = makeMat('mat_tent_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matCrate = makeMat('mat_tent_crate', 'secondary_trim', { color: pal.crate, roughness: 0.62, metalness: 0.06, microKind: 'panel_lines' });
    const matTank = makeMat('mat_tent_tank', 'metal_hardware', { color: '#3E8E6E', roughness: 0.22, metalness: 0.52, hdrMetalness: 0.82 });
    const matBadge = makeMat('mat_tent_badge', 'cloth_accent', { color: pal.badgeBg, roughness: 0.46, metalness: 0.04 });
    const matFlag = makeMat('mat_tent_flag', 'cloth_accent', { color: pal.badgeBg, roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide });
    const matGlow = makeMat('mat_tent_interior_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_tent_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_field;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tent_plinth) matByName.mat_tent_plinth.color.set(p.plinth);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_roof) matByName.mat_tent_roof.color.set(p.roof);
        if (matByName.mat_tent_skirt) matByName.mat_tent_skirt.color.set(p.skirt);
        if (matByName.mat_tent_sandbag) matByName.mat_tent_sandbag.color.set(p.sandbag);
        if (matByName.mat_tent_steel) matByName.mat_tent_steel.color.set(p.steel);
        if (matByName.mat_tent_crate) matByName.mat_tent_crate.color.set(p.crate);
        if (matByName.mat_tent_badge) matByName.mat_tent_badge.color.set(p.badgeBg);
        if (matByName.mat_tent_flag) matByName.mat_tent_flag.color.set(p.badgeBg);
        if (matByName.mat_tent_interior_glow) {
            matByName.mat_tent_interior_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_tent_interior_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_tent_interior_glow, p.glow, 1.35);
        }
        if (matByName.mat_tent_beacon) {
            matByName.mat_tent_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_tent_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_tent_beacon, bHex, 1.65);
        }
    });

    // ---- 1. Ground Plinth & Timber Duckboard Walkway ----
    const plinth = markNamedPart(makeMesh('tent_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plankGeo = makeRoundedBox(1.24 * S, 0.06 * S, 0.14 * S, 0.015 * S, 1, 2.5);
    const walkwayStartZ = L.wallD * 0.5 + 0.08 * S;
    for (let i = 0; i < 5; i++) {
        const pz = walkwayStartZ + i * 0.165 * S;
        if (pz + 0.08 * S > L.plinthD * 0.5 - 0.04 * S) break;
        const plank = makeMesh(`duckboard_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(0, L.plinthH + 0.018 * S, pz);
        plank.rotation.y = (rand() - 0.5) * 0.035;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // ---- 2. Main Tapered Canvas Walls, Moisture Skirt & Corner Poles ----
    const wallBaseY = L.plinthH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('tent_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.35, L.wallTaper), matCanvas));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const skirtH = 0.34 * S;
    const skirtMesh = makeMesh('tent_moisture_skirt', makeRoundedBox(L.wallW + 0.08 * S, skirtH, L.wallD + 0.08 * S, 0.05 * S, 2, 2.45), matSkirt);
    skirtMesh.position.set(0, wallBaseY + skirtH * 0.5, 0);
    animGroup.add(skirtMesh);

    const poleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPole * 2.2, L.wallH + 0.08 * S, L.rPole * 2.2, 0.02 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pole = makeMesh(`tent_corner_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, poleGeo, matSteel);
            pole.position.set(sx * (L.wallW * 0.485), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.485));
            animGroup.add(pole);
        }
    }
    poleGeo.dispose();

    // ---- 3. Flared Canvas Roof, Matching Gables, Ridge Pole & Guy-Lines ----
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('tent_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('tent_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.16 * S, 0.18 * S, 0.035 * S, 2, 2.5)), matSteel));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const ridgeCapGeo = makeRoundedBox(0.10 * S, 0.22 * S, 0.24 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`tent_ridge_cap_${sx > 0 ? 'l' : 'r'}`, ridgeCapGeo, matSkirt);
        cap.position.set(sx * (L.roofW * 0.5 + 0.08 * S), roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(cap);
    }
    ridgeCapGeo.dispose();

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gable.position.set(sx * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Optional Reinforced Arch Exo-Ribs & Top Vent Cowls (structure knob: roofStyle)
    if (roofStyle === 'reinforced_arch') {
        const ribXs = [-L.wallW * 0.34, 0, L.wallW * 0.34];
        const halfSpanZ = L.roofD * 0.49;
        for (let rIdx = 0; rIdx < ribXs.length; rIdx++) {
            const rx = ribXs[rIdx];
            const pts = [];
            for (let k = 0; k <= 10; k++) {
                const gz = -halfSpanZ + (k / 10) * halfSpanZ * 2;
                const gy = roofBaseY + evalFlaredRoofY(rx, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.09 * S;
                pts.push([rx, gy, gz]);
            }
            const ribGeo = makeTaperedTube(pts, 0.055 * S, 16, 8, { profile: 'rect', squareness: 0.7, normalHint: [1, 0, 0] });
            const ribMesh = makeMesh(`tent_arch_rib_${rIdx + 1}`, ribGeo, matSteel);
            animGroup.add(ribMesh);
        }
        const cowlGeo = makeRoundedBox(0.54 * S, 0.24 * S, 0.36 * S, 0.04 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            const cowl = makeMesh(`tent_roof_cowl_${sx > 0 ? 'l' : 'r'}`, cowlGeo, matSteel);
            cowl.position.set(sx * (L.wallW * 0.24), roofBaseY + L.pitchH + 0.10 * S, -0.14 * S);
            animGroup.add(cowl);
        }
        cowlGeo.dispose();
    }

    // Guy-Ropes & Ground Stakes clamped strictly inside plinth bounds
    const stakeGeo = makeRoundedBox(0.08 * S, 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.6);
    const maxStakeX = L.plinthW * 0.5 - 0.14 * S;
    const maxStakeZ = L.plinthD * 0.5 - 0.14 * S;
    let ropeIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            ropeIdx++;
            const eaveX = sx * (L.roofW * 0.48);
            const eaveZ = sz * (L.roofD * 0.48);
            const eaveY = roofBaseY + evalFlaredRoofY(eaveX, eaveZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
            const stakeX = sx * Math.min(L.roofW * 0.5 + 0.24 * S, maxStakeX);
            const stakeZ = sz * Math.min(L.roofD * 0.5 + 0.22 * S, maxStakeZ);
            const stake = makeMesh(`tent_stake_${ropeIdx}`, stakeGeo, matSteel);
            stake.position.set(stakeX, L.plinthH + 0.08 * S, stakeZ);
            stake.rotation.z = -sx * 0.22;
            stake.rotation.x = sz * 0.22;
            animGroup.add(stake);
            makeStrutBetween(
                `tent_guy_rope_${ropeIdx}`,
                [eaveX, eaveY + 0.02 * S, eaveZ],
                [stakeX, L.plinthH + 0.14 * S, stakeZ],
                0.014 * S, matSkirt, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    stakeGeo.dispose();

    // ---- 4. Front Triage Entry Vestibule, Awning, Rolled Flaps & Medical Cross Signage ----
    const doorW = 1.24 * S;
    const doorH = 1.66 * S;
    const doorFrame = markNamedPart(makeMesh('tent_entry_vestibule', makeRecessedPanel(doorW, doorH, 0.28 * S, 0.10 * S, 0.20 * S, 0.02 * S), matSkirt));
    doorFrame.position.set(0, wallBaseY + doorH * 0.5, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const entryCurtain = makeMesh('tent_entry_curtain', makeRoundedBox(doorW - 0.24 * S, doorH - 0.18 * S, 0.05 * S, 0.015 * S, 1, 2.5), matGlow, false);
    entryCurtain.position.set(0, wallBaseY + doorH * 0.5, L.wallD * 0.5 + 0.01 * S);
    animGroup.add(entryCurtain);

    const awningMesh = markNamedPart(makeMesh('tent_entry_awning', makeRoundedBox(1.76 * S, 0.10 * S, 0.82 * S, 0.03 * S, 2, 2.4), matRoof));
    awningMesh.position.set(0, wallBaseY + doorH + 0.18 * S, L.wallD * 0.5 + 0.36 * S);
    awningMesh.rotation.x = 0.22;
    animGroup.add(awningMesh);

    const awningPoleZ = Math.min(L.wallD * 0.5 + 0.68 * S, L.plinthD * 0.5 - 0.12 * S);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `tent_awning_pole_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.78 * S, L.plinthH - 0.02 * S, awningPoleZ],
            [sx * 0.78 * S, wallBaseY + doorH + 0.09 * S, awningPoleZ],
            0.034 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
        );
    }

    const flapPts = [
        [0, -doorH * 0.44], [L.rFlap * 0.82, -doorH * 0.44], [L.rFlap, -doorH * 0.38],
        [L.rFlap * 0.96, 0], [L.rFlap, doorH * 0.38], [L.rFlap * 0.82, doorH * 0.44], [0, doorH * 0.44]
    ];
    const flapGeo = makeLatheProfile(flapPts, 10);
    const strapGeo = makeRoundedBox(L.rFlap * 2.2, 0.06 * S, L.rFlap * 2.2, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const fx = sx * (doorW * 0.5 + L.rFlap * 0.72);
        const fz = L.wallD * 0.5 + 0.14 * S;
        const flap = makeMesh(`tent_flap_roll_${sx > 0 ? 'l' : 'r'}`, flapGeo, matCanvas);
        flap.position.set(fx, wallBaseY + doorH * 0.52, fz);
        animGroup.add(flap);
        const strap = makeMesh(`tent_flap_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matSkirt);
        strap.position.set(fx, wallBaseY + doorH * 0.52, fz);
        animGroup.add(strap);
    }
    flapGeo.dispose();
    strapGeo.dispose();

    // 512px Front Medical Signboard & Top-Down Rooftop Medic Cross Pad
    const drawCrossSign = (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.cross;
        ctx2d.lineWidth = Math.round(w * 0.035);
        ctx2d.strokeRect(w * 0.04, h * 0.07, w * 0.92, h * 0.86);
        const cx = w * 0.24, cy = h * 0.5, arm = h * 0.30, thick = h * 0.13;
        ctx2d.fillStyle = pal.cross;
        ctx2d.fillRect(cx - thick * 0.5, cy - arm, thick, arm * 2);
        ctx2d.fillRect(cx - arm, cy - thick * 0.5, arm * 2, thick);
        ctx2d.fillStyle = '#252B33';
        ctx2d.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MEDIC', w * 0.42, h * 0.52, w * 0.50);
    };
    const matSignDecal = makeCanvasDecal('mat_medic_sign_decal', drawCrossSign, {
        width: 512, height: 256, roughness: 0.38, metalness: 0.06
    });
    const signBoard = markNamedPart(makeMesh('tent_sign_board', makeRoundedBox(1.16 * S, 0.44 * S, 0.08 * S, 0.02 * S, 2, 2.5), matBadge));
    signBoard.position.set(0, wallBaseY + doorH + 0.42 * S, L.wallD * 0.5 + 0.14 * S);
    animGroup.add(signBoard);
    mountSurfaceDecal('tent_sign_face', signBoard, matSignDecal, [1.08 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const drawRoofCross = (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#333B44';
        ctx2d.lineWidth = Math.round(w * 0.03);
        ctx2d.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);
        const arm = w * 0.34, thick = w * 0.15;
        ctx2d.fillStyle = pal.cross;
        ctx2d.fillRect(w * 0.5 - thick * 0.5, h * 0.5 - arm, thick, arm * 2);
        ctx2d.fillRect(w * 0.5 - arm, h * 0.5 - thick * 0.5, arm * 2, thick);
    };
    const matRoofCrossDecal = makeCanvasDecal('mat_medic_roof_cross', drawRoofCross, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.04
    });
    const slopeZ = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofPadZ = L.roofD * 0.23;
    const roofPadY = roofBaseY + evalFlaredRoofY(0, roofPadZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.06 * S;
    const roofMarkerPad = markNamedPart(makeMesh('tent_roof_marker_pad', makeRoundedBox(1.06 * S, 0.06 * S, 1.06 * S, 0.02 * S, 2, 2.5), matBadge));
    roofMarkerPad.position.set(0, roofPadY, roofPadZ);
    roofMarkerPad.rotation.x = slopeZ * 0.92;
    animGroup.add(roofMarkerPad);
    mountSurfaceDecal('tent_roof_cross_decal', roofMarkerPad, matRoofCrossDecal, [0.96 * S, 0.96 * S], { face: '+y', surfaceOffset: 0.006 * S, parent: roofMarkerPad });

    // ---- 5. Side & Rear Triage Windows + Rear Exhaust Vent (4-View Polish) ----
    const winW = 0.78 * S, winH = 0.68 * S;
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(winW - 0.18 * S, winH - 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winRollGeo = makeRoundedBox(winW + 0.08 * S, 0.12 * S, 0.14 * S, 0.04 * S, 2, 2.3);
    const winY = wallBaseY + 1.24 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const wallSlopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const wallSlopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0.25 * S, Math.PI * 0.5, -wallSlopeX],
        [2, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.25 * S, -Math.PI * 0.5, -wallSlopeX],
        [3, -0.75 * S, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -wallSlopeZ]
    ]) {
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matSkirt);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tent_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wr = makeMesh(`tent_win_roll_${wi}`, winRollGeo, matRoof);
        wr.position.set(wx + Math.sin(ry) * 0.05 * S, winY + winH * 0.52, wz + Math.cos(ry) * 0.05 * S);
        wr.rotation.y = ry;
        animGroup.add(wf, wg, wr);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winRollGeo.dispose();

    const rearVent = markNamedPart(makeMesh('tent_rear_vent', makeRecessedPanel(0.86 * S, 0.72 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S), matSteel));
    rearVent.position.set(0.82 * S, wallBaseY + 1.12 * S, -(L.wallD * 0.5 * taperAtWin + 0.03 * S));
    rearVent.rotation.y = Math.PI;
    animGroup.add(rearVent);

    const matStencilDecal = makeCanvasDecal('mat_medic_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#384048';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8E2D4';
        ctx2d.font = `bold ${Math.round(h * 0.42)}px monospace`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MED-01', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('tent_rear_stencil', rearVent, matStencilDecal, [0.58 * S, 0.24 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: rearVent });

    // ---- 6. Grounded Sandbag Perimeter Cover (Clamped inside Plinth) ----
    const bagW = 0.56 * S, bagH = 0.20 * S, bagD = 0.30 * S;
    const bagGeo = makeRoundedBox(bagW, bagH, bagD, 0.07 * S, 2, 2.2);
    const bagClampedZ = Math.min(L.wallD * 0.5 + 0.42 * S, L.plinthD * 0.5 - bagD * 0.5 - 0.06 * S);
    const bagLeftX = Math.min(L.wallW * 0.38, L.plinthW * 0.5 - bagW * 0.5 - 0.08 * S);
    const sandbagCoords = [
        [bagLeftX, L.plinthH + bagH * 0.42, bagClampedZ, 0.04],
        [bagLeftX - bagW * 0.92, L.plinthH + bagH * 0.42, bagClampedZ + 0.02 * S, -0.05],
        [bagLeftX - bagW * 0.46, L.plinthH + bagH * 1.24, bagClampedZ, 0.02],
        [-bagLeftX, L.plinthH + bagH * 0.42, -bagClampedZ, -0.04],
        [-bagLeftX + bagW * 0.92, L.plinthH + bagH * 0.42, -bagClampedZ - 0.02 * S, 0.05],
        [-bagLeftX + bagW * 0.46, L.plinthH + bagH * 1.24, -bagClampedZ, -0.03]
    ];
    for (let bi = 0; bi < sandbagCoords.length; bi++) {
        const [bx, by, bz, ry] = sandbagCoords[bi];
        const bag = makeMesh(`tent_sandbag_${bi + 1}`, bagGeo, matSandbag);
        bag.position.set(bx, by, bz);
        bag.rotation.set((rand() - 0.5) * 0.05, ry, (rand() - 0.5) * 0.05);
        animGroup.add(bag);
    }
    bagGeo.dispose();

    // ---- 7. Hero Asymmetric Field Gear: Generator, O2 Rack, Medical Crates, Stretcher & Beacon Flag ----
    if (hasFieldGear) {
        // Right side (-X): Field Power Generator & Pressurized O2 Cylinder Rack
        const genW = 0.62 * S, genH = 0.58 * S, genD = 0.84 * S;
        const genX = -Math.min(L.wallW * 0.5 + genW * 0.5 + 0.06 * S, L.plinthW * 0.5 - genW * 0.5 - 0.06 * S);
        const genZ = -0.55 * S;
        const genBody = markNamedPart(makeMesh('medic_field_generator', makeRoundedBox(genW, genH, genD, 0.05 * S, 2, 2.5), matCrate));
        genBody.position.set(genX, L.plinthH + genH * 0.48, genZ);
        animGroup.add(genBody);

        const genVent = makeMesh('medic_gen_vent', makeRecessedPanel(genW * 0.72, genH * 0.54, 0.08 * S, 0.05 * S, 0.04 * S, 0.01 * S, { upAxis: '-x' }), matSteel);
        genVent.position.set(genX - genW * 0.5 - 0.01 * S, L.plinthH + genH * 0.50, genZ);
        animGroup.add(genVent);

        const genLed = makeMesh('medic_gen_status_led', makeRoundedBox(0.06 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.5), matBeacon, false);
        genLed.position.set(genX - genW * 0.48, L.plinthH + genH * 0.82, genZ + genD * 0.30);
        animGroup.add(genLed);

        const cablePts = [
            [genX + genW * 0.42, L.plinthH + genH * 0.35, genZ],
            [genX + genW * 0.58, L.plinthH + 0.12 * S, genZ + 0.10 * S],
            [-L.wallW * 0.47, L.plinthH + 0.24 * S, genZ + 0.16 * S]
        ];
        const cableMesh = makeMesh('medic_power_conduit', makeTaperedTube(cablePts, 0.032 * S, 10, 6), matSkirt);
        animGroup.add(cableMesh);

        // Twin Pressurized O2 Cylinders (Watertight Lathe)
        const tankH = 0.84 * S;
        const tankPts = [
            [0, 0], [L.rTank * 0.92, 0], [L.rTank, 0.05 * S], [L.rTank, tankH * 0.76],
            [L.rTank * 0.52, tankH * 0.90], [L.rTank * 0.28, tankH * 0.92], [L.rTank * 0.28, tankH], [0, tankH]
        ];
        const tankGeo = makeLatheProfile(tankPts, 12);
        const rackX = genX;
        const rackZ = 0.65 * S;
        const rackBase = makeMesh('medic_o2_rack_base', makeRoundedBox(0.46 * S, 0.08 * S, 0.72 * S, 0.02 * S, 1, 2.5), matSteel);
        rackBase.position.set(rackX, L.plinthH + 0.03 * S, rackZ);
        animGroup.add(rackBase);
        for (const [ti, dz] of [[1, -0.17 * S], [2, 0.17 * S]]) {
            const tank = makeMesh(`medic_o2_tank_${ti}`, tankGeo, matTank);
            tank.position.set(rackX, L.plinthH + 0.06 * S, rackZ + dz);
            animGroup.add(tank);
        }
        tankGeo.dispose();
        const rackBand = makeMesh('medic_o2_rack_band', makeRoundedBox(0.32 * S, 0.06 * S, 0.66 * S, 0.015 * S, 1, 2.5), matSteel);
        rackBand.position.set(rackX, L.plinthH + 0.52 * S, rackZ);
        animGroup.add(rackBand);

        // Front-Right (-X, +Z): Stacked Medical Supply Crates
        const crateW = 0.66 * S, crateH = 0.36 * S, crateD = 0.50 * S;
        const crateX = -Math.min(L.wallW * 0.36, L.plinthW * 0.5 - crateW * 0.5 - 0.08 * S);
        const crateZ = Math.min(L.wallD * 0.5 + 0.42 * S, L.plinthD * 0.5 - crateD * 0.5 - 0.08 * S);
        const crateBot = markNamedPart(makeMesh('medic_supply_crate_bot', makeRoundedBox(crateW, crateH, crateD, 0.04 * S, 2, 2.5), matCrate));
        crateBot.position.set(crateX, L.plinthH + crateH * 0.48, crateZ);
        crateBot.rotation.y = 0.12;
        animGroup.add(crateBot);

        const crateTop = makeMesh('medic_supply_crate_top', makeRoundedBox(crateW * 0.82, crateH * 0.84, crateD * 0.82, 0.035 * S, 2, 2.5), matBadge);
        crateTop.position.set(crateX + 0.03 * S, L.plinthH + crateH * 1.32, crateZ - 0.02 * S);
        crateTop.rotation.y = -0.08;
        animGroup.add(crateTop);
        mountSurfaceDecal('medic_crate_cross', crateTop, matRoofCrossDecal, [0.24 * S, 0.24 * S], { face: '+y', surfaceOffset: 0.005 * S, parent: crateTop });

        // Left Side (+X): Stretcher Leaning & Medical Beacon + Skinned Flag Mast
        const mastX = Math.min(L.wallW * 0.5 + 0.20 * S, L.plinthW * 0.5 - 0.18 * S);
        const mastZ = -L.wallD * 0.34;
        const mastTopY = roofBaseY + L.pitchH + 1.05 * S;
        const mastBase = makeMesh('medic_mast_base', makeRoundedBox(0.32 * S, 0.16 * S, 0.32 * S, 0.03 * S, 2, 2.5), matSteel);
        mastBase.position.set(mastX, L.plinthH + 0.07 * S, mastZ);
        animGroup.add(mastBase);
        makeStrutBetween('medic_comms_mast', [mastX, L.plinthH + 0.04 * S, mastZ], [mastX, mastTopY, mastZ], 0.042 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('medic_mast_brace', [L.wallW * 0.45, wallBaseY + L.wallH * 0.85, mastZ], [mastX, wallBaseY + L.wallH * 0.85, mastZ], 0.028 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

        const beaconPts = [[0, 0], [L.rBeacon, 0], [L.rBeacon, L.rBeacon * 0.8], [L.rBeacon * 0.72, L.rBeacon * 1.45], [0, L.rBeacon * 1.65]];
        const beaconDome = markNamedPart(makeMesh('beacon_core', makeLatheProfile(beaconPts, 12), matBeacon, false));
        beaconDome.position.set(mastX, mastTopY - 0.02 * S, mastZ);
        animGroup.add(beaconDome);

        // Gently billowing skinned medical flag attached near mast top
        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [mastX + 0.03 * S, mastTopY - 0.46 * S, mastZ], {
            role: 'flag_sway', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-25, 25] }
        });
        const flagGeo = makeSubdividedSheet(0.88 * S, 0.52 * S, 0.018 * S, {
            segX: 8, segY: 4, centered: false, curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2
        });
        flagGeo.translate(0, -0.26 * S, 0);
        const flagRig = bindAutoSkinByAxis('medic_flag_cloth', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
        });
        flagRig.mesh.receiveShadow = false;
    }

    // ---- 8. Standard Building Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, Math.min(L.wallD * 0.5 + 0.55 * S, L.plinthD * 0.5 - 0.10 * S)], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 + 0.06 * S, wallBaseY + 1.25 * S, -0.65 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, wallMesh, roofMesh], { name: 'col_medic_tent_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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