// Asset: elixir_of_iron_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Broad-shouldered forged-iron apothecary flask with opaque molten-iron elixir,
// rotating iron-heart core_pivot, riveted armor cage, shield-crest decal, and hanging wax tag.

export const meta = {
    id: 'elixir_of_iron_bottle',
    name: 'Elixir of Iron Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'defense_buff'],
    sceneTags: ['potion', 'elixir', 'iron', 'bottle', 'flask', 'loot', 'pickup', 'alchemy', 'armor', 'dwarf_veteran', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.45, max: 0.88, step: 0.08 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        hasIronCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Elixir', values: { rarity: 'epic', accentColor: '', fillRatio: 0.76, bodyHeight: 0.30, hasIronCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Iron Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.48, bodyHeight: 0.24, hasIronCage: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Titan Bastion Flask', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, bodyHeight: 0.36, hasIronCage: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Molten Forge Brew', values: { rarity: 'epic', accentColor: '#FF9E2C', fillRatio: 0.80, bodyHeight: 0.30, hasIronCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unarmored Quicksilver', values: { rarity: 'legendary', accentColor: '#5EEAD4', fillRatio: 0.64, bodyHeight: 0.34, hasIronCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elixir_of_wrath_bottle', 'elixir_of_sorcery_bottle', 'dwarven_forge_anvil', 'ironbound_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, smooth01, lodSeg, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.88, 0.76);
    const bodyHeight = clamp(options.bodyHeight, 0.24, 0.38, 0.30);
    const hasIronCage = options.hasIronCage !== undefined ? Boolean(options.hasIronCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight, hasIronCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { iron: '#46505E', brass: '#A9B6C4', liquid: '#7E95AD', core: '#4FA3E3', wax: '#9E3440', cork: '#9C6B3F', leather: '#5A3A22' },
        epic: { iron: '#3A414A', brass: '#D4A24C', liquid: '#9AA8B8', core: '#FF9E2C', wax: '#B83344', cork: '#8B5A32', leather: '#52341E' },
        legendary: { iron: '#2C323B', brass: '#E6B84C', liquid: '#C2CFD9', core: '#00E5FF', wax: '#C93B4B', cork: '#7A4A28', leather: '#472B18' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const liqHex = accentColor ? resolveHex(accentColor, pal.liquid) : pal.liquid;

    const L = strictLayout({
        S,
        rBelly: 0.150 * S,
        bodyH: bodyHeight * S,
        neckH: 0.092 * S,
        rNeck: 0.050 * S,
        rCore: 0.036 * S,
        bellyBandY: bodyHeight * 0.46 * S,
        lipY: (bodyHeight + 0.092) * S,
        glassFloorY: 0.010 * S,
        liqBottomY: 0.024 * S
    });

    const matGlass = makeMat('mat_flask_glass', 'glass_clear', {
        color: '#CFE4F2', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_flask_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.34, hdrMetalness: 0.62,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.65 : 0.16,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matCore = makeMat('mat_iron_core', 'emissive_core', {
        color: coreHex, roughness: 0.16, metalness: 0.48, hdrMetalness: 0.80,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matIron = makeMat('mat_iron_cage', 'primary_surface', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCork = makeMat('mat_flask_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matLeather = makeMat('mat_neck_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matParchment = makeMat('mat_tag_parchment', 'cloth_accent', {
        color: '#E9D9B8', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_wax_seal', 'cloth_accent', {
        color: pal.wax, roughness: 0.42, metalness: 0.04
    });

    const matCrestDecal = makeCanvasDecal('decal_iron_crest', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D8E2EC';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.17);
        ctx.lineTo(w * 0.74, h * 0.28);
        ctx.lineTo(w * 0.69, h * 0.56);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.lineTo(w * 0.31, h * 0.56);
        ctx.lineTo(w * 0.26, h * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3A414A';
        ctx.fillRect(w * 0.36, h * 0.36, w * 0.28, h * 0.08);
        ctx.fillRect(w * 0.45, h * 0.36, w * 0.10, h * 0.24);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Fe', w * 0.5, h * 0.83, w * 0.46);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const lHex = applied.accentColor ? rHex(applied.accentColor, p.liquid) : p.liquid;
        if (matByName.mat_iron_cage) matByName.mat_iron_cage.color.set(p.iron);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_flask_cork) matByName.mat_flask_cork.color.set(p.cork);
        if (matByName.mat_neck_leather) matByName.mat_neck_leather.color.set(p.leather);
        if (matByName.mat_flask_liquid) {
            matByName.mat_flask_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_flask_liquid, cHex, 0.16);
            setNightEmissive(matByName.mat_flask_liquid, cHex, 0.65);
        }
        if (matByName.mat_iron_core) {
            matByName.mat_iron_core.color.set(cHex);
            setDayEmissive(matByName.mat_iron_core, cHex, 0.38);
            setNightEmissive(matByName.mat_iron_core, cHex, 1.55);
        }
    });

    const profileKnots = [
        [0.00, L.rBelly * 0.70],
        [0.14, L.rBelly * 0.94],
        [0.46, L.rBelly * 1.00],
        [0.76, L.rBelly * 0.86],
        [0.92, L.rNeck * 1.24],
        [1.00, L.rNeck]
    ];
    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        for (let i = 0; i < profileKnots.length - 1; i++) {
            const [u0, r0] = profileKnots[i];
            const [u1, r1] = profileKnots[i + 1];
            if (u <= u1) {
                const t = smooth01((u - u0) / Math.max(1e-5, u1 - u0));
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rNeck;
    };

    const segBody = lodSeg(18, 12);
    const glassPairs = [[0, L.glassFloorY]];
    for (let i = 0; i <= 12; i++) {
        const y = L.glassFloorY + (i / 12) * (L.bodyH - L.glassFloorY);
        glassPairs.push([evalOuterR(y), y]);
    }
    glassPairs.push(
        [L.rNeck, L.bodyH + L.neckH * 0.74],
        [L.rNeck * 1.28, L.lipY - 0.010 * S],
        [L.rNeck * 1.28, L.lipY],
        [L.rNeck * 0.84, L.lipY],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.46],
        [0, L.bodyH + L.neckH * 0.46]
    );
    const glassGeo = makeLatheProfile(glassPairs, segBody);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqTopY = L.liqBottomY + (L.bodyH - L.liqBottomY - 0.022 * S) * fillRatio;
    const liqPairs = [[0, L.liqBottomY]];
    for (let i = 0; i <= 9; i++) {
        const y = L.liqBottomY + (i / 9) * (liqTopY - L.liqBottomY);
        liqPairs.push([evalOuterR(y) * 0.86, y]);
    }
    liqPairs.push([evalOuterR(liqTopY) * 0.62, liqTopY - 0.004 * S], [0, liqTopY - 0.006 * S]);
    const liqGeo = makeLatheProfile(liqPairs, lodSeg(16, 12));
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const meniscusGeo = makeLatheProfile([
        [evalOuterR(liqTopY) * 0.78, liqTopY - 0.003 * S],
        [evalOuterR(liqTopY) * 0.87, liqTopY - 0.001 * S],
        [evalOuterR(liqTopY) * 0.87, liqTopY + 0.004 * S],
        [evalOuterR(liqTopY) * 0.76, liqTopY + 0.002 * S]
    ], lodSeg(16, 10));
    animGroup.add(makeMesh('flask_meniscus_ring', meniscusGeo, matCore, false));
    meniscusGeo.dispose();

    const coreY = Math.min(liqTopY - L.rCore * 1.15, L.liqBottomY + (liqTopY - L.liqBottomY) * 0.52);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });
    const rawCoreGeo = new THREE.OctahedronGeometry(L.rCore, 0);
    rawCoreGeo.scale(0.86, 1.32, 0.86);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo));
    corePivot.add(markNamedPart(makeMesh('flask_iron_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.048, 0.34, 0.036, 1.00],
        [2, -0.052, 0.54, -0.028, 0.85],
        [3, 0.024, 0.72, -0.046, 0.72],
        [4, -0.034, 0.28, 0.050, 0.90]
    ]) {
        const by = L.liqBottomY + (liqTopY - L.liqBottomY - 0.016 * S) * byFrac;
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matCore, false);
        bub.position.set(bx * S, by, bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const baseCoasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBelly * 0.74, 0],
        [L.rBelly * 0.78, 0.016 * S],
        [L.rBelly * 0.70, 0.018 * S],
        [0, 0.012 * S]
    ], segBody));
    animGroup.add(markNamedPart(makeMesh('flask_base_foot', baseCoasterGeo, matIron)));
    baseCoasterGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.80, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 1.04, L.lipY + 0.048 * S],
        [L.rNeck * 0.96, L.lipY + 0.056 * S],
        [0, L.lipY + 0.058 * S]
    ], lodSeg(14, 10));
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lipY + 0.052 * S],
        [L.rNeck * 0.88, L.lipY + 0.052 * S],
        [L.rNeck * 0.92, L.lipY + 0.066 * S],
        [L.rNeck * 0.62, L.lipY + 0.078 * S],
        [0, L.lipY + 0.080 * S]
    ], lodSeg(12, 8)));
    animGroup.add(markNamedPart(makeMesh('flask_cork_cap', corkCapGeo, matIron)));
    corkCapGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 14);
    const pullRing = makeMesh('flask_stopper_ring', ringGeo, matBrass);
    pullRing.position.set(0, L.lipY + 0.092 * S, 0);
    animGroup.add(pullRing);
    ringGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.008 * S],
        [L.rNeck * 1.32, L.bodyH + 0.014 * S],
        [L.rNeck * 1.32, L.bodyH + 0.044 * S],
        [L.rNeck * 0.98, L.bodyH + 0.048 * S]
    ], lodSeg(14, 10)));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', neckCollarGeo, matIron)));
    neckCollarGeo.dispose();

    const neckCordGeo = makeLatheProfile([
        [L.rNeck * 1.02, L.bodyH + 0.046 * S],
        [L.rNeck * 1.24, L.bodyH + 0.050 * S],
        [L.rNeck * 1.24, L.bodyH + 0.068 * S],
        [L.rNeck * 1.02, L.bodyH + 0.072 * S]
    ], lodSeg(14, 10));
    animGroup.add(makeMesh('flask_neck_cord', neckCordGeo, matLeather));
    neckCordGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.lipY - 0.012 * S],
        [L.rNeck * 1.34, L.lipY - 0.006 * S],
        [L.rNeck * 1.34, L.lipY + 0.008 * S],
        [L.rNeck * 0.88, L.lipY + 0.008 * S]
    ], lodSeg(14, 10)));
    animGroup.add(makeMesh('flask_lip_rim', lipRingGeo, matBrass));
    lipRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.32, L.bodyH + 0.029 * S, Math.sin(a) * L.rNeck * 1.32);
        animGroup.add(stud);
    }

    if (hasIronCage) {
        const footArmorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBelly * 0.72, 0.008 * S],
            [L.rBelly * 0.88, 0.012 * S],
            [L.rBelly * 0.94, 0.040 * S],
            [L.rBelly * 0.84, 0.046 * S],
            [L.rBelly * 0.74, 0.024 * S]
        ], segBody));
        animGroup.add(markNamedPart(makeMesh('flask_base_armor_ring', footArmorGeo, matIron)));
        footArmorGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const rivet = makeMesh(`flask_base_rivet_${i + 1}`, studGeo, matBrass);
            rivet.position.set(Math.cos(a) * L.rBelly * 0.92, 0.028 * S, Math.sin(a) * L.rBelly * 0.92);
            animGroup.add(rivet);
        }

        const rBand = evalOuterR(L.bellyBandY) + 0.007 * S;
        const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBand - 0.005 * S, L.bellyBandY - 0.020 * S],
            [rBand + 0.009 * S, L.bellyBandY - 0.016 * S],
            [rBand + 0.009 * S, L.bellyBandY + 0.016 * S],
            [rBand - 0.005 * S, L.bellyBandY + 0.020 * S]
        ], segBody));
        animGroup.add(markNamedPart(makeMesh('flask_belly_band', bellyBandGeo, matIron)));
        bellyBandGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.026 * S + (k / 8) * (L.bodyH - 0.002 * S);
                const r = evalOuterR(y) + 0.010 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.009 * S, 12, 6, { profile: 'strap', aspect: 0.65 });
            animGroup.add(markNamedPart(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matIron)));
            ribGeo.dispose();
        }

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const lugY = L.bodyH * 0.78;
            const lugR = evalOuterR(lugY) + 0.012 * S;
            const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.028 * S, 0.006 * S, 1, 2.4));
            const lug = makeMesh(`flask_shoulder_lug_${side}`, lugGeo, matBrass);
            lug.position.set(sgn * lugR, lugY, 0);
            lug.rotation.z = -sgn * 0.28;
            animGroup.add(lug);
            lugGeo.dispose();
        }

        const rCrest = 0.042 * S;
        const crestGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S],
            [rCrest, -0.006 * S],
            [rCrest * 1.04, 0.006 * S],
            [rCrest * 0.94, 0.012 * S],
            [0, 0.012 * S]
        ], 16));
        crestGeo.rotateX(Math.PI * 0.5);
        const crestMesh = markNamedPart(makeMesh('flask_front_crest', crestGeo, matBrass));
        crestMesh.position.set(0, L.bellyBandY, rBand + 0.010 * S);
        animGroup.add(crestMesh);
        crestGeo.dispose();

        const decalSize = rCrest * 1.72;
        mountSurfaceDecal('flask_crest_decal', crestMesh, matCrestDecal, [decalSize, decalSize], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.042 * S, 0.014 * S, 0.005 * S, 1, 2.4));
        const rearPlate = makeMesh('flask_rear_plate', rearPlateGeo, matBrass);
        rearPlate.position.set(0, L.bellyBandY, -(rBand + 0.009 * S));
        animGroup.add(rearPlate);
        rearPlateGeo.dispose();

        const tagYBot = L.bodyH * 0.52;
        const tagYTop = L.bodyH * 0.74;
        let maxTagSpanR = 0;
        for (let k = 0; k <= 6; k++) {
            const ySample = tagYBot + (k / 6) * (tagYTop - tagYBot);
            maxTagSpanR = Math.max(maxTagSpanR, evalOuterR(ySample));
        }
        const tagR = maxTagSpanR + 0.018 * S;
        const tagY = (tagYBot + tagYTop) * 0.5;
        const tagCordPts = [
            [L.rNeck * 1.18, L.bodyH + 0.056 * S, 0],
            [evalOuterR(L.bodyH * 0.88) + 0.016 * S, L.bodyH * 0.86, 0],
            [tagR, tagY + 0.028 * S, 0]
        ];
        const tagCordGeo = makeTaperedTube(tagCordPts, 0.0045 * S, 8, 6);
        animGroup.add(makeMesh('flask_tag_cord', tagCordGeo, matLeather));
        tagCordGeo.dispose();

        const tagGeo = makeRoundedBox(0.010 * S, 0.056 * S, 0.042 * S, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('flask_hang_tag', tagGeo, matParchment));
        tagMesh.position.set(tagR, tagY, 0);
        tagMesh.rotation.z = 0.06;
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const sealGeo = new THREE.CylinderGeometry(0.013 * S, 0.014 * S, 0.008 * S, 10);
        sealGeo.rotateZ(Math.PI * 0.5);
        const sealMesh = makeMesh('flask_wax_seal', sealGeo, matWax);
        sealMesh.position.set(tagR + 0.007 * S, tagY + 0.012 * S, 0);
        animGroup.add(sealMesh);
        sealGeo.dispose();
    }

    studGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_elixir_iron_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}