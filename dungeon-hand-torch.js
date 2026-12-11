// Asset: dungeon_hand_torch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi handheld dungeon torch with wrapped grip, forged iron brazier cage, and volumetric stylized flame.
export const meta = {
    id: 'dungeon_hand_torch',
    name: 'Dungeon Explorer Torch',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'light_source', 'energy_core'],
    sceneTags: ['torch', 'weapon', 'light', 'dungeon', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        cageWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasGuardCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dungeon Explorer Torch', values: { rarity: 'rare', accentColor: '', shaftLength: 0.56, cageWidth: 0.16, hasGuardCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pitch Torch', values: { rarity: 'common', accentColor: '', shaftLength: 0.44, cageWidth: 0.12, hasGuardCage: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Brazier Torch', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.72, cageWidth: 0.22, hasGuardCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Soulfire Torch', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.60, cageWidth: 0.18, hasGuardCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Signal Torch', values: { rarity: 'legendary', accentColor: '#FF3B6B', shaftLength: 0.52, cageWidth: 0.20, hasGuardCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wall_iron_sconce', 'dungeon_stone_brazier', 'adventurer_lantern', 'wooden_dungeon_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.44, 0.72, 0.56);
    const cageWidth = clamp(options.cageWidth, 0.12, 0.22, 0.16);
    const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, cageWidth, hasGuardCage, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { wood: '#8C5E36', leather: '#5A3A22', iron: '#434A54', brass: '#8E887A', cloth: '#B89B72', flame: '#FF9E2C', halo: '#FF5E1A' },
        rare: { wood: '#9C6B3F', leather: '#523420', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', flame: '#FF9E2C', halo: '#FF6A1A' },
        epic: { wood: '#6E4726', leather: '#3B2838', iron: '#2F3644', brass: '#A371F7', cloth: '#5B428A', flame: '#00E5FF', halo: '#2F81F7' },
        legendary: { wood: '#7E4F28', leather: '#4C2B1B', iron: '#323740', brass: '#E2B354', cloth: '#C93B4B', flame: '#FFB833', halo: '#FF4B2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const flameHex = resolveHex(accentColor, pal.flame);
    const haloHex = resolveHex(accentColor, pal.halo);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        upperShaftLen: shaftLength * 0.44 * S,
        rShaftBot: 0.028 * S,
        rShaftTop: 0.044 * S,
        rCup: cageWidth * 0.56 * S,
        cupH: 0.105 * S,
        rCage: cageWidth * 0.50 * S,
        cageH: 0.125 * S,
        rFlame: cageWidth * 0.34 * S,
        flameH: (0.20 + cageWidth * 0.25) * S,
        hasGuardCage: hasGuardCage ? 1 : 0
    });

    const matWood = makeMat('mat_torch_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_torch_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_torch_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_torch_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matCloth = makeMat('mat_torch_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matCharred = makeMat('mat_torch_charred', 'stone_mineral', {
        color: '#2B2624', roughness: 0.90, metalness: 0.02, microKind: 'bark',
        emissive: flameHex, emissiveIntensity: nightMode ? 0.42 : 0.10,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.10, nightEmissive: flameHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matFlameCore = makeMat('mat_torch_flame_core', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.65,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.65, nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFlameHalo = makeMat('mat_torch_flame_halo', 'emissive_core', {
        color: haloHex, roughness: 0.16, metalness: 0.02,
        transparent: true, opacity: 0.36, depthWrite: false,
        emissive: haloHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: haloHex, dayEmissiveIntensity: 0.45, nightEmissive: haloHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matFlameCore, { pulseHz: 2.2, pulseAmpRange: [0.85, 1.25] });
    registerMaterialEffect(matFlameHalo, { pulseHz: 1.8, pulseAmpRange: [0.80, 1.20] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const fHex = rHex(applied.accentColor, p.flame);
        const hHex = rHex(applied.accentColor, p.halo);
        if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
        if (matByName.mat_torch_leather) matByName.mat_torch_leather.color.set(p.leather);
        if (matByName.mat_torch_iron) matByName.mat_torch_iron.color.set(p.iron);
        if (matByName.mat_torch_brass) matByName.mat_torch_brass.color.set(p.brass);
        if (matByName.mat_torch_cloth) matByName.mat_torch_cloth.color.set(p.cloth);
        if (matByName.mat_torch_charred) {
            setDayEmissive(matByName.mat_torch_charred, fHex, 0.10);
            setNightEmissive(matByName.mat_torch_charred, fHex, 0.42);
        }
        if (matByName.mat_torch_flame_core) {
            matByName.mat_torch_flame_core.color.set(fHex);
            setDayEmissive(matByName.mat_torch_flame_core, fHex, 0.65);
            setNightEmissive(matByName.mat_torch_flame_core, fHex, 1.55);
        }
        if (matByName.mat_torch_flame_halo) {
            matByName.mat_torch_flame_halo.color.set(hHex);
            setDayEmissive(matByName.mat_torch_flame_halo, hHex, 0.45);
            setNightEmissive(matByName.mat_torch_flame_halo, hHex, 1.15);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matFlameCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'torch_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('torch_pommel_ring', pommelRingGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.015 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('torch_tassel', [
        [0, 0, 0], [0.007 * S, -0.062 * S, -0.009 * S], [0.012 * S, -0.132 * S, -0.014 * S]
    ], [0.014 * S, 0.020 * S, 0.007 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const shaftY0 = gripRes.topY - 0.018 * S;
    const cupBaseY = gripRes.topY + L.upperShaftLen;
    const shaftSeg = lodSeg(14, 10);
    const shaftGeo = makeLatheProfile([
        [0, shaftY0],
        [L.rShaftBot, shaftY0],
        [L.rShaftBot * 1.06, shaftY0 + L.upperShaftLen * 0.22],
        [L.rShaftBot * 1.18, shaftY0 + L.upperShaftLen * 0.56],
        [L.rShaftTop * 0.94, cupBaseY - 0.032 * S],
        [L.rShaftTop * 1.08, cupBaseY - 0.008 * S],
        [L.rShaftTop * 1.02, cupBaseY + 0.015 * S],
        [0, cupBaseY + 0.015 * S]
    ], shaftSeg);
    const shaftMesh = markNamedPart(makeMesh('torch_shaft_wood', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const bandFracs = [0.28, 0.72];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const bf = bandFracs[bi];
        const by = shaftY0 + L.upperShaftLen * bf;
        const rBand = (L.rShaftBot + (L.rShaftTop - L.rShaftBot) * bf) + 0.0065 * S;
        const bh = 0.024 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, by - bh * 0.5],
            [rBand - 0.004 * S, by - bh * 0.5],
            [rBand, by - bh * 0.34],
            [rBand, by + bh * 0.34],
            [rBand - 0.004 * S, by + bh * 0.5],
            [0, by + bh * 0.5]
        ], shaftSeg), 0.12);
        animGroup.add(makeMesh(`torch_shaft_band_${bi + 1}`, bandGeo, bi === 0 ? matBrass : matIron));
        bandGeo.dispose();

        for (let ri = 0; ri < 4; ri++) {
            const ang = Math.PI * 0.25 + ri * Math.PI * 0.5;
            const riv = makeMesh(`torch_band_${bi + 1}_rivet_${ri}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(ang) * (rBand + 0.0015 * S), by, Math.sin(ang) * (rBand + 0.0015 * S));
            animGroup.add(riv);
        }
    }

    const escY = shaftY0 + L.upperShaftLen * 0.50;
    const rShaftEsc = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * 0.50;
    const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, 2.4), 0.12);
    const escPlate = markNamedPart(makeMesh('torch_escutcheon_plate', escGeo, matIron));
    escPlate.position.set(0, escY, rShaftEsc - 0.002 * S);
    animGroup.add(escPlate);
    escGeo.dispose();

    const crestMat = makeCanvasDecal('mat_torch_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = flameHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.quadraticCurveTo(w * 0.80, h * 0.52, w * 0.5, h * 0.84);
        ctx2d.quadraticCurveTo(w * 0.20, h * 0.52, w * 0.5, h * 0.16);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32 });
    mountSurfaceDecal('torch_guild_crest', escPlate, crestMat, [0.038 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, escY + 0.022 * S, -(rShaftEsc - 0.008 * S)],
        [0, escY + 0.020 * S, -(rShaftEsc + 0.024 * S)],
        [0, escY - 0.012 * S, -(rShaftEsc + 0.032 * S)],
        [0, escY - 0.026 * S, -(rShaftEsc + 0.016 * S)]
    ], [0.009 * S, 0.008 * S, 0.007 * S, 0.005 * S], 10, 8, { profile: 'd_trim' }), 0.12);
    animGroup.add(markNamedPart(makeMesh('torch_rear_hook', hookGeo, matIron)));
    hookGeo.dispose();

    const cupTopY = cupBaseY + L.cupH;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, cupBaseY - 0.012 * S],
        [L.rShaftTop * 1.18, cupBaseY - 0.012 * S],
        [L.rCup * 0.82, cupBaseY + L.cupH * 0.16],
        [L.rCup * 1.06, cupBaseY + L.cupH * 0.36],
        [L.rCup * 1.02, cupBaseY + L.cupH * 0.54],
        [L.rCup * 0.88, cupBaseY + L.cupH * 0.68],
        [L.rCup * 0.96, cupTopY - 0.010 * S],
        [L.rCup * 0.90, cupTopY],
        [L.rCup * 0.76, cupTopY],
        [L.rCup * 0.64, cupTopY - 0.036 * S],
        [0, cupTopY - 0.038 * S]
    ], lodSeg(16, 12)), 0.14);
    const dripGuard = markNamedPart(makeMesh('torch_drip_guard', cupGeo, matIron));
    animGroup.add(dripGuard);
    cupGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, cupBaseY + L.cupH * 0.30],
        [L.rCup * 1.09, cupBaseY + L.cupH * 0.34],
        [L.rCup * 1.09, cupBaseY + L.cupH * 0.48],
        [0, cupBaseY + L.cupH * 0.52]
    ], lodSeg(16, 12)), 0.12);
    animGroup.add(makeMesh('torch_drip_brass_rim', trimRingGeo, matBrass));
    trimRingGeo.dispose();

    const emberBedGeo = makeSmoothBlob(L.rCup * 0.66, { wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 11 });
    const emberBed = markNamedPart(makeMesh('torch_ember_bed', emberBedGeo, matCharred));
    emberBed.position.set(0, cupTopY - 0.008 * S, 0);
    animGroup.add(emberBed);
    emberBedGeo.dispose();

    const pitchWrapGeo = wrapRibbonOnSurface(
        (y, t) => L.rCup * (0.64 - 0.12 * t),
        cupTopY - 0.012 * S,
        cupTopY + 0.056 * S,
        { turns: 2.6, samples: 28, thickness: 0.012 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('torch_pitch_wrap', pitchWrapGeo, matCloth)));
    pitchWrapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + 0.35;
        const rOff = L.rCup * 0.34;
        const ragGeo = makeSmoothBlob(L.rCup * 0.34, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleX: 0.92, scaleY: 1.25, scaleZ: 0.88, seed: 30 + i * 7 });
        const rag = makeMesh(`torch_rag_bundle_${i}`, ragGeo, i % 2 === 0 ? matCloth : matCharred);
        rag.position.set(Math.cos(ang) * rOff, cupTopY + 0.026 * S, Math.sin(ang) * rOff);
        rag.rotation.set((rand() - 0.5) * 0.18, ang, (rand() - 0.5) * 0.18);
        animGroup.add(rag);
        ragGeo.dispose();
    }

    for (let ci = 0; ci < 3; ci++) {
        const cAng = ci * (Math.PI * 2 / 3) + 0.5;
        const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rCup * 0.22, 0)), 0.10);
        const coal = makeMesh(`torch_coal_chunk_${ci}`, coalGeo, matCharred);
        coal.position.set(Math.cos(cAng) * L.rCup * 0.28, cupTopY + 0.052 * S, Math.sin(cAng) * L.rCup * 0.28);
        coal.rotation.set(rand() * 0.6, rand() * 1.2, rand() * 0.6);
        animGroup.add(coal);
        coalGeo.dispose();
    }

    if (hasGuardCage) {
        const crownY = cupTopY + L.cageH;
        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.015 * S, 0.040 * S, 5)), 0.12);
        for (let i = 0; i < 4; i++) {
            const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                [ca * L.rCup * 0.82, cupBaseY + L.cupH * 0.52, sa * L.rCup * 0.82],
                [ca * L.rCage * 1.12, cupTopY + L.cageH * 0.36, sa * L.rCage * 1.12],
                [ca * L.rCage * 1.06, cupTopY + L.cageH * 0.74, sa * L.rCage * 1.06],
                [ca * L.rCage * 0.90, crownY + 0.008 * S, sa * L.rCage * 0.90]
            ], [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S], 12, 8, { profile: 'd_trim' }), 0.12);
            animGroup.add(makeMesh(`torch_cage_rib_${i}`, ribGeo, matIron));
            ribGeo.dispose();

            const bolt = makeMesh(`torch_cage_bolt_${i}`, rivetGeo, matBrass);
            bolt.position.set(ca * L.rCup * 0.96, cupTopY - 0.006 * S, sa * L.rCup * 0.96);
            animGroup.add(bolt);

            const finial = makeMesh(`torch_cage_finial_${i}`, finialGeo, matBrass);
            finial.position.set(ca * L.rCage * 0.92, crownY + 0.022 * S, sa * L.rCage * 0.92);
            finial.rotation.set(sa * 0.28, 0, -ca * 0.28);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        const crownGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCage * 0.90, 0.011 * S, 8, lodSeg(18, 12)), 0.14);
        const crown = markNamedPart(makeMesh('torch_cage_crown', crownGeo, matIron));
        crown.rotation.x = Math.PI * 0.5;
        crown.position.set(0, crownY, 0);
        animGroup.add(crown);
        crownGeo.dispose();
    }
    rivetGeo.dispose();

    const flameBaseY = cupTopY + 0.036 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, flameBaseY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.8 }
    }));

    const flameGeo = makeLatheProfile([
        [0, 0],
        [L.rFlame * 0.72, L.flameH * 0.08],
        [L.rFlame * 1.05, L.flameH * 0.26],
        [L.rFlame * 0.88, L.flameH * 0.50],
        [L.rFlame * 0.52, L.flameH * 0.74],
        [L.rFlame * 0.20, L.flameH * 0.92],
        [0, L.flameH]
    ], lodSeg(14, 10));
    const flamePair = makeVolumetricShellPair('torch_flame_shell', flameGeo, matFlameCore, matFlameHalo, {
        coreScale: 0.68, gltfSafeOpaqueCore: true
    });
    corePivot.add(flamePair.group);
    flameGeo.dispose();

    for (let ti = 0; ti < 3; ti++) {
        const tAng = ti * (Math.PI * 2 / 3) + 0.4;
        const ca = Math.cos(tAng);
        const sa = Math.sin(tAng);
        const tH = L.flameH * (0.68 + ti * 0.10);
        const tongueGeo = makeTaperedTube([
            [ca * L.rFlame * 0.36, 0.010 * S, sa * L.rFlame * 0.36],
            [ca * L.rFlame * 0.78, tH * 0.42, sa * L.rFlame * 0.78],
            [ca * L.rFlame * 0.42 - sa * 0.014 * S, tH * 0.78, sa * L.rFlame * 0.42 + ca * 0.014 * S],
            [ca * L.rFlame * 0.12, tH, sa * L.rFlame * 0.12]
        ], [L.rFlame * 0.34, L.rFlame * 0.28, L.rFlame * 0.14, 0.004 * S], 10, 7, { profile: 'round' });
        corePivot.add(makeMesh(`torch_flame_tongue_${ti}`, tongueGeo, matFlameCore, false));
        tongueGeo.dispose();
    }

    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
    const sparkOffsets = [
        [0.034 * S, L.flameH * 0.92, 0.022 * S],
        [-0.030 * S, L.flameH * 1.06, -0.018 * S],
        [0.012 * S, L.flameH * 1.18, -0.028 * S]
    ];
    for (let si = 0; si < sparkOffsets.length; si++) {
        const sp = makeMesh(`torch_ember_spark_${si}`, sparkGeo, matFlameCore, false);
        sp.position.set(sparkOffsets[si][0], sparkOffsets[si][1], sparkOffsets[si][2]);
        sp.rotation.set(si * 0.7, si * 1.1, si * 0.5);
        sp.userData.allowFloat = true;
        corePivot.add(sp);
    }
    sparkGeo.dispose();

    const flameTipY = flameBaseY + L.flameH * 1.04;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, flameTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_torch_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}