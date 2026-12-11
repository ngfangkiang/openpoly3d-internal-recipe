// Asset: isometric_potion_prop | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Isometric Alchemical Potion Prop (handheld_showcase | alchemical_vessel | vinyl_chibi)
// Watertight glass/opaque-liquid parity, exact evalOuterR harness clearance, 4-view detail.

export const meta = {
    id: 'isometric_potion_prop',
    name: 'Isometric Alchemical Potion',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['isometric', 'potion', 'flask', 'alchemy', 'loot', 'pickup', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.42, max: 0.88, step: 0.06 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.36, step: 0.02 },
        hasTagAndHarness: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Elixir',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.72, bodyHeight: 0.30, hasTagAndHarness: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mana Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.46, bodyHeight: 0.24, hasTagAndHarness: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Alchemist Flask',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, bodyHeight: 0.36, hasTagAndHarness: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Night Brew',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, bodyHeight: 0.30, hasTagAndHarness: true, nightMode: true, scale: 1.04 }
        },
        alt_silhouette: {
            label: 'Bare Crimson Draught',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.64, bodyHeight: 0.28, hasTagAndHarness: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['isometric_mana_crystal_shard', 'isometric_alchemist_satchel', 'isometric_spell_scroll', 'isometric_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.88, 0.72);
    const bodyHeightRaw = clamp(options.bodyHeight, 0.24, 0.36, 0.30);
    const hasTagAndHarness = options.hasTagAndHarness !== undefined ? Boolean(options.hasTagAndHarness) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight: bodyHeightRaw, hasTagAndHarness, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { liquid: '#2F81F7', core: '#7CE8FF', cage: '#9AA8B8', leather: '#4B3A2E', wax: '#2F6FD6', cork: '#9C6B3F' },
        epic: { liquid: '#A348F5', core: '#E09EFF', cage: '#D4A24C', leather: '#5A3A22', wax: '#C93B4B', cork: '#8D5B34' },
        legendary: { liquid: '#FF3B6B', core: '#FFD166', cage: '#E8B84B', leather: '#4D2C1E', wax: '#B8253A', cork: '#7C4D2A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        bodyH: bodyHeightRaw * S,
        neckH: 0.105 * S,
        rBase: 0.094 * S,
        rBelly: 0.148 * S,
        rNeck: 0.048 * S,
        rLip: 0.064 * S,
        rRing: (0.148 + 0.056) * S,
        rRingTube: 0.0052 * S,
        tagW: 0.064 * S,
        tagH: 0.082 * S,
        tagD: 0.009 * S,
        rSeal: 0.028 * S,
        plinthH: 0.022 * S
    });

    const matGlass = makeMat('mat_flask_glass', 'glass_clear', {
        color: '#DDF5FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_flask_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.05 : 0.26,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.26,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    const matCore = makeMat('mat_flask_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.55,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCork = makeMat('mat_flask_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matCage = makeMat('mat_flask_cage', 'metal_hardware', {
        color: pal.cage, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matLeather = makeMat('mat_flask_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matParchment = makeMat('mat_flask_parchment', 'cloth_accent', {
        color: '#F3E3C3', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_flask_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.44, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.08, h * 0.07, w * 0.84, h * 0.86);

        ctx.strokeStyle = '#9A632C';
        ctx.lineWidth = Math.max(2, w * 0.018);
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.42, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#B8334A';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.58, h * 0.42);
        ctx.lineTo(w * 0.50, h * 0.58);
        ctx.lineTo(w * 0.42, h * 0.42);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#4A2E19';
        ctx.font = `bold ${Math.round(w * 0.14)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ELIXIR', w * 0.50, h * 0.78, w * 0.74);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });

    const matSealDecal = makeCanvasDecal('mat_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFE4A8';
        ctx.lineWidth = Math.max(4, w * 0.045);
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.50, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFE4A8';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.28 : w * 0.11;
            const px = w * 0.50 + Math.cos(a) * r;
            const py = h * 0.50 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const gLiq = rHex(applied.accentColor, p.liquid);
        const gCore = rHex(applied.accentColor, p.core);
        if (matByName.mat_flask_cage) matByName.mat_flask_cage.color.set(p.cage);
        if (matByName.mat_flask_leather) matByName.mat_flask_leather.color.set(p.leather);
        if (matByName.mat_flask_wax) matByName.mat_flask_wax.color.set(p.wax);
        if (matByName.mat_flask_cork) matByName.mat_flask_cork.color.set(p.cork);
        if (matByName.mat_flask_liquid) {
            matByName.mat_flask_liquid.color.set(gLiq);
            setDayEmissive(matByName.mat_flask_liquid, gLiq, 0.26);
            setNightEmissive(matByName.mat_flask_liquid, gLiq, 1.05);
        }
        if (matByName.mat_flask_core) {
            matByName.mat_flask_core.color.set(gCore);
            setDayEmissive(matByName.mat_flask_core, gCore, 0.55);
            setNightEmissive(matByName.mat_flask_core, gCore, 1.65);
        }
    });

    const outerProfile = [
        [L.rBase, 0],
        [L.rBase * 1.12, L.bodyH * 0.14],
        [L.rBelly, L.bodyH * 0.46],
        [L.rBelly * 0.92, L.bodyH * 0.72],
        [L.rBelly * 0.64, L.bodyH * 0.90],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rLip, L.bodyH + L.neckH]
    ];

    const evalOuterR = (y) => {
        if (y <= outerProfile[0][1]) return outerProfile[0][0];
        for (let i = 1; i < outerProfile.length; i++) {
            const [r0, y0] = outerProfile[i - 1];
            const [r1, y1] = outerProfile[i];
            if (y <= y1) {
                const t = (y - y0) / Math.max(1e-5, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return outerProfile[outerProfile.length - 1][0];
    };

    const glassGeo = makeLatheProfile([
        [0, 0],
        ...outerProfile,
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH],
        [0, L.bodyH]
    ], 22);
    const glassMesh = markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.036 * S) * fillRatio;
    const liqPts = [[0, liqBotY]];
    for (let k = 0; k <= 6; k++) {
        const y = liqBotY + (k / 6) * (liqTopY - liqBotY);
        const r = Math.max(0.01 * S, evalOuterR(y) - 0.013 * S);
        liqPts.push([r, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = Math.max(0.018 * S, evalOuterR(liqTopY) - 0.015 * S);
    const meniscusGeo = makeLatheProfile([
        [0, liqTopY - 0.002 * S],
        [rMeniscus * 0.72, liqTopY + 0.002 * S],
        [rMeniscus, liqTopY + 0.009 * S],
        [rMeniscus * 0.90, liqTopY + 0.010 * S],
        [0, liqTopY + 0.003 * S]
    ], 18);
    animGroup.add(makeMesh('flask_liquid_meniscus', meniscusGeo, matCore, false));
    meniscusGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, liqBotY + (liqTopY - liqBotY) * 0.50, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.1 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    coreGeo.scale(0.85, 1.35, 0.85);
    corePivot.add(markNamedPart(makeMesh('flask_arcane_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bi, bx, fy, bz, bs] of [
        [1, 0.038, 0.36, 0.028, 1.05],
        [2, -0.042, 0.54, -0.024, 0.85],
        [3, 0.018, 0.72, -0.036, 0.72],
        [4, -0.022, 0.28, 0.040, 0.92],
        [5, 0.006, 0.84, 0.022, 0.64]
    ]) {
        const by = liqBotY + (liqTopY - liqBotY) * fy;
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matCore, false);
        bub.position.set(bx * S, Math.min(liqTopY - 0.010 * S, by), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 1.12, 0], [L.rBase * 1.16, L.plinthH * 0.45],
        [L.rBase * 1.06, L.plinthH], [L.rBase * 0.92, L.plinthH], [0, L.plinthH * 0.45]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('flask_base_plinth', plinthGeo, matCage));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const corkBaseY = L.bodyH + L.neckH * 0.42;
    const corkTopY = L.bodyH + L.neckH + 0.060 * S;
    const corkGeo = makeLatheProfile([
        [0, corkBaseY],
        [L.rNeck * 0.80, corkBaseY],
        [L.rNeck * 0.90, L.bodyH + L.neckH],
        [L.rNeck * 1.12, corkTopY - 0.008 * S],
        [L.rNeck * 0.96, corkTopY],
        [0, corkTopY + 0.004 * S]
    ], 14);
    const corkMesh = markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork));
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const corkRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.90, corkTopY - 0.016 * S],
        [L.rNeck * 1.18, corkTopY - 0.012 * S],
        [L.rNeck * 1.18, corkTopY - 0.002 * S],
        [L.rNeck * 0.90, corkTopY + 0.002 * S]
    ], 14));
    animGroup.add(makeMesh('flask_cork_ring', corkRingGeo, matCage));
    corkRingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    finialGeo.scale(1.0, 1.25, 1.0);
    const finialMesh = makeMesh('flask_cork_finial_gem', finialGeo, matCore);
    finialMesh.position.set(0, corkTopY + 0.018 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.008 * S],
        [L.rNeck * 1.28, L.bodyH + 0.014 * S],
        [L.rNeck * 1.28, L.bodyH + 0.044 * S],
        [L.rNeck * 0.96, L.bodyH + 0.050 * S]
    ], 16));
    animGroup.add(makeMesh('flask_neck_collar', neckCollarGeo, matCage));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.012 * S],
        [L.rLip * 1.08, L.bodyH + L.neckH - 0.006 * S],
        [L.rLip * 1.08, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('flask_lip_rim', lipRimGeo, matCage));
    lipRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5) * Math.PI;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matCage);
        stud.position.set(Math.cos(a) * L.rNeck * 1.26, L.bodyH + 0.029 * S, Math.sin(a) * L.rNeck * 1.26);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyH * 0.48, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.24, 0, -0.16] });
    const orbitGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 28));
    orbitGeo.rotateX(Math.PI * 0.5);
    const orbitMesh = markNamedPart(makeMesh('flask_orbit_ring', orbitGeo, matCage, false));
    orbitMesh.userData.allowFloat = true;
    ring1Offset.add(orbitMesh);
    orbitGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    for (const [idx, sgn] of [[1, 1], [2, -1]]) {
        const pip = makeMesh(`flask_orbit_pip_${idx}`, pipGeo, matCore, false);
        pip.position.set(sgn * L.rRing, 0, 0);
        pip.userData.allowFloat = true;
        ring1Offset.add(pip);
    }
    pipGeo.dispose();

    if (hasTagAndHarness) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = L.plinthH * 0.65 + (k / 8) * (L.bodyH + 0.028 * S - L.plinthH * 0.65);
                const r = evalOuterR(y) + 0.009 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap', aspect: 0.65 });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matCage));
            ribGeo.dispose();

            const clawPts = [
                [c * (L.rBase * 1.04), L.plinthH * 0.55, s * (L.rBase * 1.04)],
                [c * (evalOuterR(L.bodyH * 0.14) + 0.011 * S), L.bodyH * 0.14, s * (evalOuterR(L.bodyH * 0.14) + 0.011 * S)],
                [c * (evalOuterR(L.bodyH * 0.28) + 0.012 * S), L.bodyH * 0.28, s * (evalOuterR(L.bodyH * 0.28) + 0.012 * S)]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`flask_base_claw_${i + 1}`, clawGeo, matCage));
            clawGeo.dispose();
        }

        const bellyY = L.bodyH * 0.46;
        const rBelt = evalOuterR(bellyY) + 0.011 * S;
        const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBelt - 0.004 * S, bellyY - 0.012 * S],
            [rBelt + 0.004 * S, bellyY - 0.010 * S],
            [rBelt + 0.004 * S, bellyY + 0.010 * S],
            [rBelt - 0.004 * S, bellyY + 0.012 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('flask_belly_band', beltGeo, matCage)));
        beltGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.022 * S, 0.004 * S, 2, 2.3));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const clasp = makeMesh(`flask_side_clasp_${side}`, claspGeo, matCage);
            clasp.position.set(sgn * (rBelt + 0.005 * S), bellyY, 0);
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const leatherCollarGeo = makeLatheProfile([
            [L.rNeck * 1.02, L.bodyH + 0.048 * S],
            [L.rNeck * 1.30, L.bodyH + 0.052 * S],
            [L.rNeck * 1.30, L.bodyH + 0.078 * S],
            [L.rNeck * 1.02, L.bodyH + 0.082 * S]
        ], 16);
        animGroup.add(makeMesh('flask_leather_collar', leatherCollarGeo, matLeather));
        leatherCollarGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.3));
        const buckle = makeMesh('flask_neck_buckle', buckleGeo, matCage);
        buckle.position.set(0, L.bodyH + 0.065 * S, L.rNeck * 1.30);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const tagCenterY = L.bodyH * 0.56;
        let maxSpanR = 0;
        for (let k = 0; k <= 6; k++) {
            const y = tagCenterY - L.tagH * 0.5 + (k / 6) * L.tagH;
            maxSpanR = Math.max(maxSpanR, evalOuterR(y));
        }
        const tagZ = maxSpanR + 0.018 * S;

        const cordPts = [
            [0, L.bodyH + 0.062 * S, L.rNeck * 1.30],
            [0, L.bodyH * 0.90, evalOuterR(L.bodyH * 0.90) + 0.014 * S],
            [0, tagCenterY + L.tagH * 0.44, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.004 * S, 8, 6);
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('flask_parchment_tag', tagGeo, matParchment));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const backSealY = L.bodyH * 0.52;
        const backSealZ = -(Math.max(evalOuterR(backSealY), evalOuterR(backSealY - L.rSeal), evalOuterR(backSealY + L.rSeal)) + 0.016 * S);
        const backStrapPts = [
            [0, L.bodyH + 0.062 * S, -(L.rNeck * 1.28)],
            [0, L.bodyH * 0.86, -(evalOuterR(L.bodyH * 0.86) + 0.014 * S)],
            [0, backSealY, backSealZ + 0.004 * S]
        ];
        const backStrapGeo = makeTaperedTube(backStrapPts, 0.0055 * S, 8, 6, { profile: 'strap' });
        animGroup.add(makeMesh('flask_back_strap', backStrapGeo, matLeather));
        backStrapGeo.dispose();

        const waxSealGeo = makeLatheProfile([
            [0, 0], [L.rSeal * 0.95, 0], [L.rSeal * 1.04, 0.005 * S],
            [L.rSeal * 0.94, 0.012 * S], [0, 0.012 * S]
        ], 16);
        waxSealGeo.rotateX(-Math.PI * 0.5);
        const waxSealMesh = markNamedPart(makeMesh('flask_back_wax_seal', waxSealGeo, matWax));
        waxSealMesh.position.set(0, backSealY, backSealZ + 0.006 * S);
        animGroup.add(waxSealMesh);
        waxSealGeo.dispose();

        mountSurfaceDecal('flask_back_seal_decal', waxSealMesh, matSealDecal, [L.rSeal * 1.56, L.rSeal * 1.56], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([glassMesh, corkMesh, plinthMesh], {
        name: 'col_potion_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}