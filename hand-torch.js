// Asset: hand_torch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi Adventurer Hand Torch with forged iron drip collar, pitch brazier, optional flame cage, volumetric ember core, and skinned wrist lanyard.

export const meta = {
    id: 'hand_torch',
    name: 'Adventurer Hand Torch',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'light_source', 'energy_core'],
    sceneTags: ['torch', 'hand_torch', 'dungeon', 'adventure', 'light', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        style: { type: 'select', group: 'style', default: 'dungeon_iron', options: ['dungeon_iron', 'royal_brass', 'arcane_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.60, step: 0.06 },
        brazierWidth: { type: 'number', group: 'proportion', default: 0.19, min: 0.15, max: 0.24, step: 0.03 },
        hasFlameCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dungeon Explorer Torch', values: { style: 'dungeon_iron', accentColor: '', shaftLength: 0.46, brazierWidth: 0.19, hasFlameCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pitch Torch', values: { style: 'dungeon_iron', accentColor: '', shaftLength: 0.36, brazierWidth: 0.15, hasFlameCage: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Royal Citadel Torch', values: { style: 'royal_brass', accentColor: '', shaftLength: 0.60, brazierWidth: 0.24, hasFlameCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Flame Torch', values: { style: 'arcane_cobalt', accentColor: '#00E5FF', shaftLength: 0.48, brazierWidth: 0.20, hasFlameCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Bowl Brass Torch', values: { style: 'royal_brass', accentColor: '#FF6B00', shaftLength: 0.42, brazierWidth: 0.22, hasFlameCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dungeon_wall_sconce', 'iron_lantern_prop', 'wooden_dungeon_shield', 'explorer_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFaceted, makeSmoothBlob, makeSkinnedTube,
        makeVolumetricShellPair, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const style = pick(options.style, ['dungeon_iron', 'royal_brass', 'arcane_cobalt'], 'dungeon_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.36, 0.60, 0.46);
    const brazierWidth = clamp(options.brazierWidth, 0.15, 0.24, 0.19);
    const hasFlameCage = options.hasFlameCage !== undefined ? Boolean(options.hasFlameCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ style, accentColor, shaftLength, brazierWidth, hasFlameCage, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: style === 'arcane_cobalt' ? 'epic' : 'rare' });

    const PALETTES = {
        dungeon_iron: { wood: '#8B5A32', leather: '#4D311E', iron: '#3E4550', trim: '#C89B4B', pitch: '#564234', ember: '#FF9E2C', halo: '#FF5E1A' },
        royal_brass: { wood: '#6E4226', leather: '#6B242B', iron: '#C9963F', trim: '#E8C872', pitch: '#4A382B', ember: '#FFB833', halo: '#FF7024' },
        arcane_cobalt: { wood: '#4C4A5E', leather: '#2E3446', iron: '#3A465C', trim: '#98B4D4', pitch: '#363C4E', ember: '#38E8FF', halo: '#2F81F7' }
    };
    const pal = PALETTES[style] || PALETTES.dungeon_iron;
    const emberHex = resolveHex(accentColor, pal.ember);
    const haloHex = resolveHex(accentColor, pal.halo);

    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.024 * S,
        shaftUpperLen: Math.max(0.14, shaftLength - 0.21) * S,
        rShaftTop: 0.036 * S,
        brazierW: brazierWidth * S,
        rBrazier: brazierWidth * 0.5 * S,
        brazierH: brazierWidth * 0.68 * S,
        rCollar: brazierWidth * 0.36 * S,
        rRivet: 0.0085 * S,
        flameH: brazierWidth * 1.15 * S
    });

    const matWood = makeMat('mat_torch_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_torch_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_torch_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
    const matTrim = makeMat('mat_torch_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matPitch = makeMat('mat_torch_pitch', 'cloth_accent', { color: pal.pitch, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matEmber = makeMat('mat_torch_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFlameHalo = makeMat('mat_torch_halo', 'emissive_core', {
        color: haloHex, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: 0.42, depthWrite: false, transparentLayer: 'outer',
        emissive: haloHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.45,
        nightEmissive: haloHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.style] || PALETTES.dungeon_iron;
        const eHex = rHex(applied.accentColor, p.ember);
        const hHex = rHex(applied.accentColor, p.halo);
        if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
        if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
        if (matByName.mat_torch_iron) matByName.mat_torch_iron.color.set(p.iron);
        if (matByName.mat_torch_trim) matByName.mat_torch_trim.color.set(p.trim);
        if (matByName.mat_torch_pitch) matByName.mat_torch_pitch.color.set(p.pitch);
        if (matByName.mat_torch_ember) {
            matByName.mat_torch_ember.color.set(eHex);
            setDayEmissive(matByName.mat_torch_ember, eHex, 0.55);
            setNightEmissive(matByName.mat_torch_ember, eHex, 1.55);
        }
        if (matByName.mat_torch_halo) {
            matByName.mat_torch_halo.color.set(hHex);
            setDayEmissive(matByName.mat_torch_halo, hHex, 0.45);
            setNightEmissive(matByName.mat_torch_halo, hHex, 1.25);
        }
    });

    // 1. Ergonomic Grip & Pommel centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matIron, gem: matTrim }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'torch_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Pommel ring + skinned leather wrist lanyard
    const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('torch_pommel_ring', ringGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const lanyardPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('torch_wrist_lanyard', [
        [0, 0, 0], [0.008 * S, -0.055 * S, -0.008 * S], [0.012 * S, -0.118 * S, -0.014 * S]
    ], [0.012 * S, 0.016 * S, 0.007 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: lanyardPivot, profile: 'ribbon', aspect: 0.28
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Sculpted Flared Wooden Shaft & Iron Binding Bands
    const shaftStartY = gripRes.topY - 0.012 * S;
    const shaftEndY = shaftStartY + L.shaftUpperLen;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.05, 0],
        [L.rGrip * 1.12, L.shaftUpperLen * 0.25],
        [L.rShaftTop * 0.88, L.shaftUpperLen * 0.65],
        [L.rShaftTop * 1.04, L.shaftUpperLen * 0.92],
        [L.rShaftTop * 0.96, L.shaftUpperLen],
        [0, L.shaftUpperLen]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('torch_wood_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midBandY = shaftStartY + L.shaftUpperLen * 0.48;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rShaftTop * 0.96, -0.018 * S],
        [L.rShaftTop * 1.08, -0.010 * S],
        [L.rShaftTop * 1.08, 0.010 * S],
        [L.rShaftTop * 0.96, 0.018 * S],
        [0, 0.018 * S]
    ], 14), 0.12);
    const midBand = markNamedPart(makeMesh('torch_shaft_band', midBandGeo, matIron));
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    // 3. Oversized Drip Collar / Handguard + Badge Decal + Rear Belt Hook
    const collarY = shaftEndY - 0.008 * S;
    const dripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rShaftTop * 1.08, -0.016 * S],
        [L.rCollar * 0.92, 0.004 * S],
        [L.rCollar * 1.14, 0.024 * S],
        [L.rCollar * 1.10, 0.038 * S],
        [L.rCollar * 0.86, 0.032 * S],
        [L.rShaftTop * 1.15, 0.042 * S],
        [0, 0.042 * S]
    ], 16), 0.14);
    const dripCollar = markNamedPart(makeMesh('torch_drip_collar', dripGeo, matIron));
    dripCollar.position.set(0, collarY, 0);
    animGroup.add(dripCollar);
    dripGeo.dispose();

    // Octagonal reinforcing flange below brazier
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rCollar * 0.96, Math.sin(a) * L.rCollar * 0.96]);
    }
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.026 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const flangeMesh = markNamedPart(makeMesh('torch_collar_flange', flangeGeo, matTrim));
    flangeMesh.position.set(0, collarY + 0.038 * S, 0);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    // Domed rivets around collar
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const riv = makeMesh(`collar_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(a) * L.rCollar * 1.06, collarY + 0.024 * S, Math.sin(a) * L.rCollar * 1.06);
        animGroup.add(riv);
    }

    // Front guild emblem plate (+Z) + 256px canvas decal
    const badgeW = 0.044 * S;
    const badgeH = 0.052 * S;
    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.016 * S, 0.006 * S, 2, 2.5));
    const badgeMesh = markNamedPart(makeMesh('torch_guild_badge', badgeGeo, matTrim));
    badgeMesh.position.set(0, midBandY, L.rShaftTop * 1.04);
    animGroup.add(badgeMesh);
    badgeGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_torch_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = emberHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.quadraticCurveTo(w * 0.80, h * 0.54, w * 0.5, h * 0.84);
        ctx2d.quadraticCurveTo(w * 0.20, h * 0.54, w * 0.5, h * 0.16);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35 });
    mountSurfaceDecal('torch_badge_decal', badgeMesh, emblemMat, [badgeW * 0.78, badgeH * 0.78], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Rear wall-mount utility hook (-Z) for back_34 visual interest
    const hookGeo = makeTaperedTube([
        [0, midBandY + 0.006 * S, -L.rShaftTop * 0.92],
        [0, midBandY + 0.004 * S, -L.rShaftTop * 1.48],
        [0, midBandY - 0.022 * S, -L.rShaftTop * 1.56],
        [0, midBandY - 0.036 * S, -L.rShaftTop * 1.32]
    ], [0.007 * S, 0.0065 * S, 0.006 * S, 0.005 * S], 12, 8);
    const hookMesh = markNamedPart(makeMesh('torch_rear_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    // 4. Forged Iron Brazier Bowl & Pitch-Soaked Fuel Bundle
    const brazierBaseY = collarY + 0.044 * S;
    const brazierTopY = brazierBaseY + L.brazierH;
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.18, 0],
        [L.rBrazier * 0.72, L.brazierH * 0.28],
        [L.rBrazier * 0.96, L.brazierH * 0.74],
        [L.rBrazier * 1.06, L.brazierH * 0.92],
        [L.rBrazier * 1.02, L.brazierH],
        [L.rBrazier * 0.84, L.brazierH],
        [L.rBrazier * 0.76, L.brazierH * 0.70],
        [0, L.brazierH * 0.62]
    ], 16), 0.14);
    const bowlMesh = markNamedPart(makeMesh('torch_brazier_bowl', bowlGeo, matIron));
    bowlMesh.position.set(0, brazierBaseY, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Brazier brass belly hoop
    const hoopGeo = new THREE.TorusGeometry(L.rBrazier * 0.93, 0.009 * S, 8, 18);
    const hoopMesh = markNamedPart(makeMesh('torch_brazier_hoop', hoopGeo, matTrim));
    hoopMesh.rotation.x = Math.PI * 0.5;
    hoopMesh.position.set(0, brazierBaseY + L.brazierH * 0.68, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    // Pitch-soaked cloth bundle nestled inside the brazier
    const pitchH = L.brazierH * 0.68;
    const pitchGeo = makeLatheProfile([
        [0, 0],
        [L.rBrazier * 0.68, 0.004 * S],
        [L.rBrazier * 0.80, pitchH * 0.35],
        [L.rBrazier * 0.74, pitchH * 0.65],
        [L.rBrazier * 0.62, pitchH * 0.88],
        [L.rBrazier * 0.38, pitchH],
        [0, pitchH]
    ], 14);
    const pitchMesh = markNamedPart(makeMesh('torch_pitch_bundle', pitchGeo, matPitch));
    pitchMesh.position.set(0, brazierBaseY + L.brazierH * 0.56, 0);
    animGroup.add(pitchMesh);
    pitchGeo.dispose();

    // 4 charred timber splints angled inside the brazier
    const splintGeo = makeRoundedBox(0.022 * S, L.brazierH * 0.54, 0.022 * S, 0.005 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.35;
        const splint = makeMesh(`torch_charred_splint_${i}`, splintGeo, matWood);
        splint.position.set(
            Math.cos(a) * L.rBrazier * 0.44,
            brazierTopY + 0.012 * S,
            Math.sin(a) * L.rBrazier * 0.44
        );
        splint.rotation.set(Math.sin(a) * 0.24 + (rand() - 0.5) * 0.06, a, -Math.cos(a) * 0.24);
        animGroup.add(splint);
    }
    splintGeo.dispose();

    // Glowing coal bed at base of flame
    const coalBedGeo = makeSmoothBlob(L.rBrazier * 0.56, { wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 11 });
    const coalBed = markNamedPart(makeMesh('torch_ember_bed', coalBedGeo, matEmber, false));
    coalBed.position.set(0, brazierTopY + 0.016 * S, 0);
    animGroup.add(coalBed);
    coalBedGeo.dispose();

    // 5. Optional Forged Iron Flame Cage (structure toggle)
    let crownTopY = brazierTopY + 0.02 * S;
    if (hasFlameCage) {
        const cageH = L.flameH * 0.72;
        crownTopY = brazierTopY + cageH;
        const crownR = L.rBrazier * 0.86;
        const crownGeo = new THREE.TorusGeometry(crownR, 0.011 * S, 8, 18);
        const crownRing = markNamedPart(makeMesh('torch_cage_crown', crownGeo, matIron));
        crownRing.rotation.x = Math.PI * 0.5;
        crownRing.position.set(0, crownTopY, 0);
        animGroup.add(crownRing);
        crownGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const ribGeo = makeTaperedTube([
                [ca * L.rBrazier * 0.94, brazierTopY - 0.018 * S, sa * L.rBrazier * 0.94],
                [ca * L.rBrazier * 1.14, brazierTopY + cageH * 0.42, sa * L.rBrazier * 1.14],
                [ca * crownR * 1.02, crownTopY + 0.006 * S, sa * crownR * 1.02]
            ], [0.010 * S, 0.009 * S, 0.0085 * S], 12, 8, { profile: 'd_trim' });
            const rib = markNamedPart(makeMesh(`torch_cage_rib_${i}`, ribGeo, matIron));
            animGroup.add(rib);
            ribGeo.dispose();

            const riv = makeMesh(`cage_rivet_${i}`, rivetGeo, matTrim);
            riv.position.set(ca * L.rBrazier * 1.04, brazierTopY - 0.006 * S, sa * L.rBrazier * 1.04);
            animGroup.add(riv);

            const finial = makeMesh(`cage_finial_${i}`, finialGeo, matTrim);
            finial.position.set(ca * crownR, crownTopY + 0.018 * S, sa * crownR);
            finial.scale.set(0.85, 1.35, 0.85);
            animGroup.add(finial);
        }
        finialGeo.dispose();
    } else {
        // Open-bowl scalloped rim studs when cage is disabled
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const stud = makeMesh(`rim_stud_${i}`, rivetGeo, matTrim);
            stud.position.set(Math.cos(a) * L.rBrazier * 1.02, brazierTopY - 0.006 * S, Math.sin(a) * L.rBrazier * 1.02);
            animGroup.add(stud);
        }
    }
    rivetGeo.dispose();

    // 6. Sculpted Volumetric Stylized Flame under core_pivot (role: 'energy_core')
    const coreOriginY = brazierTopY + 0.022 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreOriginY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 2.2 }
    }));

    const flameGeo = makeLatheProfile([
        [0, 0],
        [L.rBrazier * 0.42, L.flameH * 0.08],
        [L.rBrazier * 0.52, L.flameH * 0.28],
        [L.rBrazier * 0.40, L.flameH * 0.56],
        [L.rBrazier * 0.18, L.flameH * 0.84],
        [0, L.flameH]
    ], 14);
    const flamePair = makeVolumetricShellPair('torch_main_flame', flameGeo, matEmber, matFlameHalo, {
        coreScale: 0.72, gltfSafeOpaqueCore: true
    });
    corePivot.add(markNamedPart(flamePair.group));
    flameGeo.dispose();

    // 3 asymmetric licking flame tongues
    const tongueSpecs = [
        { ang: 0.4, rOff: 0.34, h: 0.72, lean: 0.024 },
        { ang: 2.5, rOff: 0.30, h: 0.62, lean: -0.020 },
        { ang: 4.4, rOff: 0.32, h: 0.66, lean: 0.018 }
    ];
    for (let i = 0; i < tongueSpecs.length; i++) {
        const sp = tongueSpecs[i];
        const ca = Math.cos(sp.ang);
        const sa = Math.sin(sp.ang);
        const tGeo = makeTaperedTube([
            [ca * L.rBrazier * sp.rOff, 0.01 * S, sa * L.rBrazier * sp.rOff],
            [ca * L.rBrazier * (sp.rOff + 0.12), L.flameH * sp.h * 0.48, sa * L.rBrazier * (sp.rOff + 0.12)],
            [ca * L.rBrazier * 0.16 + sp.lean * S, L.flameH * sp.h, sa * L.rBrazier * 0.16]
        ], [0.020 * S, 0.015 * S, 0.003 * S], 10, 8);
        const tongue = makeMesh(`torch_flame_tongue_${i}`, tGeo, matEmber, false);
        corePivot.add(tongue);
        tGeo.dispose();
    }

    // 2 floating spark motes near the flame apex
    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
    const sparkCoords = [[0.036 * S, L.flameH * 0.92, 0.022 * S], [-0.030 * S, L.flameH * 1.06, -0.018 * S]];
    for (let i = 0; i < sparkCoords.length; i++) {
        const spark = makeMesh(`torch_spark_${i}`, sparkGeo, matEmber, false);
        spark.position.set(sparkCoords[i][0], sparkCoords[i][1], sparkCoords[i][2]);
        spark.userData.allowFloat = true;
        corePivot.add(spark);
    }
    sparkGeo.dispose();

    const tipY = Math.max(crownTopY, coreOriginY + L.flameH);
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_torch_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}