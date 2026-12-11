// Asset: mana_potion | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'mana_potion',
    name: 'Arcane Mana Potion',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['mana', 'potion', 'elixir', 'flask', 'loot', 'pickup', 'alchemy', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.40, max: 0.90, step: 0.05 },
        hasArcaneCage: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Mana Flask', values: { rarity: 'epic', accentColor: '', fillRatio: 0.76, hasArcaneCage: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Vial', values: { rarity: 'common', accentColor: '', fillRatio: 0.45, hasArcaneCage: false, hasOrbitRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Archmage Grand Elixir', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, hasArcaneCage: true, hasOrbitRing: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Astral Brew', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.80, hasArcaneCage: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Caged Sapphire Draught', values: { rarity: 'rare', accentColor: '#5B8CFF', fillRatio: 0.65, hasArcaneCage: true, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['health_potion', 'arcane_spellbook', 'alchemist_workbench', 'crystal_mana_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.76);
    const hasArcaneCage = options.hasArcaneCage !== undefined ? Boolean(options.hasArcaneCage) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasArcaneCage, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { liquid: '#2E86DE', core: '#74C0FC', metal: '#8E99A8', wax: '#3B5998', cork: '#9C6B3F' },
        rare: { liquid: '#246BFD', core: '#5CE1E6', metal: '#B8C4D0', wax: '#2F4FA8', cork: '#926036' },
        epic: { liquid: '#1E6BFF', core: '#00E5FF', metal: '#D4A24C', wax: '#8E2A5C', cork: '#8B5A32' },
        legendary: { liquid: '#4C3BFF', core: '#5DF2FF', metal: '#E6B84C', wax: '#C93B4B', cork: '#7A4A28' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rBelly: 0.152 * S,
        rBase: 0.098 * S,
        rNeck: 0.048 * S,
        bodyH: 0.275 * S,
        neckH: 0.105 * S,
        corkH: 0.072 * S,
        rOrbitRing: 0.196 * S
    });

    const matGlass = makeMat('mat_mana_glass', 'glass_clear', {
        color: '#D8F4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_mana_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.35,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCore = makeMat('mat_mana_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.16,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCork = makeMat('mat_mana_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_mana_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matOrbit = makeMat('mat_mana_orbit_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'uniform'
    });
    const matParchment = makeMat('mat_mana_parchment', 'cloth_accent', {
        color: '#F6E8CC', roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_mana_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.44, metalness: 0.04
    });

    const matLabelDecal = makeCanvasDecal('mat_mana_label_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.save();
        ctx.translate(w * 0.5, h * 0.44);
        ctx.fillStyle = '#1D5FD6';
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F6E8CC';
        ctx.beginPath();
        ctx.arc(w * 0.07, -h * 0.03, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#00B8D9';
        ctx.beginPath();
        ctx.moveTo(w * 0.10, -h * 0.09);
        ctx.lineTo(w * 0.13, -h * 0.02);
        ctx.lineTo(w * 0.20, 0);
        ctx.lineTo(w * 0.13, h * 0.02);
        ctx.lineTo(w * 0.10, h * 0.09);
        ctx.lineTo(w * 0.07, h * 0.02);
        ctx.lineTo(0, 0);
        ctx.lineTo(w * 0.07, -h * 0.02);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#4A2E1B';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MANA', w * 0.5, h * 0.78, w - 56);
    }, { width: 256, height: 256, roughness: 0.76, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const lHex = rHex(applied.accentColor, p.liquid);
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_mana_metal) matByName.mat_mana_metal.color.set(p.metal);
        if (matByName.mat_mana_orbit_ring) matByName.mat_mana_orbit_ring.color.set(p.metal);
        if (matByName.mat_mana_wax) matByName.mat_mana_wax.color.set(p.wax);
        if (matByName.mat_mana_cork) matByName.mat_mana_cork.color.set(p.cork);
        if (matByName.mat_mana_liquid) {
            matByName.mat_mana_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_mana_liquid, lHex, 0.35);
            setNightEmissive(matByName.mat_mana_liquid, lHex, 1.35);
        }
        if (matByName.mat_mana_core) {
            matByName.mat_mana_core.color.set(cHex);
            setDayEmissive(matByName.mat_mana_core, cHex, 0.48);
            setNightEmissive(matByName.mat_mana_core, cHex, 1.65);
        }
    });

    const evalOuterR = (y) => {
        if (y >= L.bodyH) return L.rNeck;
        const u = clamp(y / L.bodyH, 0, 1, 0);
        const bulge = Math.sin(Math.pow(u, 0.78) * Math.PI);
        const baseLerp = L.rBase * (1 - u) + L.rNeck * u;
        return baseLerp + (L.rBelly - baseLerp) * Math.pow(bulge, 0.85);
    };

    const glassPts = [[0, 0], [L.rBase * 0.90, 0]];
    for (let i = 1; i <= 12; i++) {
        const y = (i / 12) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck, L.bodyH + L.neckH * 0.76],
        [L.rNeck * 1.30, L.bodyH + L.neckH * 0.94],
        [L.rNeck * 1.24, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqBotY = 0.015 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.032 * S) * fillRatio;
    const liqPts = [[0, liqBotY], [evalOuterR(liqBotY) * 0.84, liqBotY]];
    for (let i = 1; i <= 8; i++) {
        const y = liqBotY + (i / 8) * (liqTopY - liqBotY);
        liqPts.push([evalOuterR(y) * 0.88, y]);
    }
    liqPts.push(
        [evalOuterR(liqTopY) * 0.88, liqTopY + 0.004 * S],
        [evalOuterR(liqTopY) * 0.72, liqTopY],
        [0, liqTopY - 0.004 * S]
    );
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const coreY = liqBotY + (liqTopY - liqBotY) * 0.52;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
    });
    const coreCrystalRaw = new THREE.OctahedronGeometry(0.036 * S, 0);
    coreCrystalRaw.scale(0.82, 1.35, 0.82);
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(coreCrystalRaw, true));
    corePivot.add(markNamedPart(makeMesh('flask_mana_core_crystal', coreCrystalGeo, matCore, false)));
    coreCrystalGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.032, 0.34, 0.024, 1.0],
        [2, -0.036, 0.56, -0.020, 0.85],
        [3, 0.012, 0.74, -0.030, 0.72],
        [4, -0.020, 0.28, 0.034, 0.92],
        [5, 0.038, 0.62, -0.014, 0.66]
    ]) {
        const by = Math.min(liqTopY - 0.018 * S, liqBotY + (liqTopY - liqBotY) * byFrac);
        const maxR = evalOuterR(by) * 0.66;
        const dist = Math.hypot(bx * S, bz * S);
        const clampScale = dist > maxR && dist > 1e-5 ? maxR / dist : 1.0;
        const bub = makeMesh(`flask_mana_bubble_${bi}`, bubbleGeo, matCore, false);
        bub.position.set(bx * S * clampScale, by, bz * S * clampScale);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkY0 = L.bodyH + L.neckH * 0.42;
    const corkTopY = L.bodyH + L.neckH + L.corkH;
    const corkGeo = makeLatheProfile([
        [0, corkY0],
        [L.rNeck * 0.80, corkY0],
        [L.rNeck * 0.86, L.bodyH + L.neckH],
        [L.rNeck * 1.14, corkTopY - 0.008 * S],
        [L.rNeck * 1.02, corkTopY],
        [0, corkTopY + 0.004 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.94, L.bodyH + L.neckH + 0.018 * S],
        [L.rNeck * 1.12, L.bodyH + L.neckH + 0.022 * S],
        [L.rNeck * 1.16, L.bodyH + L.neckH + 0.038 * S],
        [L.rNeck * 0.98, L.bodyH + L.neckH + 0.042 * S]
    ], 14));
    animGroup.add(makeMesh('flask_cork_band', corkBandGeo, matMetal));
    corkBandGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [L.rNeck * 0.88, corkTopY - 0.004 * S],
        [L.rNeck * 0.72, corkTopY + 0.014 * S],
        [L.rNeck * 0.34, corkTopY + 0.024 * S],
        [0, corkTopY + 0.026 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('flask_cork_cap', corkCapGeo, matMetal)));
    corkCapGeo.dispose();

    const topperGemRaw = new THREE.OctahedronGeometry(0.022 * S, 0);
    topperGemRaw.scale(0.85, 1.25, 0.85);
    const topperGemGeo = bakeConvexEdgeHighlight(makeFaceted(topperGemRaw, true));
    const topperGem = makeMesh('flask_cork_gem', topperGemGeo, matCore);
    topperGem.position.set(0, corkTopY + 0.036 * S, 0);
    animGroup.add(markNamedPart(topperGem));
    topperGemGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.008 * S],
        [L.rNeck * 1.32, L.bodyH + 0.014 * S],
        [L.rNeck * 1.32, L.bodyH + 0.044 * S],
        [L.rNeck * 0.96, L.bodyH + 0.050 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', neckCollarGeo, matMetal)));
    neckCollarGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.86, L.bodyH + L.neckH - 0.012 * S],
        [L.rNeck * 1.36, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.36, L.bodyH + L.neckH + 0.009 * S],
        [L.rNeck * 0.86, L.bodyH + L.neckH + 0.009 * S]
    ], 16));
    animGroup.add(makeMesh('flask_lip_rim', lipRingGeo, matMetal));
    lipRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rNeck * 1.30, L.bodyH + 0.029 * S, Math.sin(a) * L.rNeck * 1.30);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const baseFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 1.08, 0],
        [L.rBase * 1.12, 0.022 * S],
        [L.rBase * 0.94, 0.026 * S],
        [0, 0.010 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flask_base_plinth', baseFootGeo, matMetal)));
    baseFootGeo.dispose();

    const backMedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.006 * S, 2, 2.4));
    const backMed = makeMesh('flask_back_crest', backMedGeo, matMetal);
    backMed.position.set(0, L.bodyH + 0.029 * S, -(L.rNeck * 1.30));
    backMed.rotation.z = Math.PI * 0.25;
    animGroup.add(backMed);
    backMedGeo.dispose();

    if (hasArcaneCage) {
        const spiralGeo = wrapRibbonOnSurface(
            () => L.rNeck + 0.006 * S,
            L.bodyH + 0.044 * S,
            L.bodyH + L.neckH - 0.014 * S,
            { turns: 2.25, samples: 28, thickness: 0.004 * S, width: 0.008 * S, profile: 'strap' }
        );
        animGroup.add(markNamedPart(makeMesh('flask_neck_spiral_wire', spiralGeo, matMetal)));
        spiralGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.016 * S + (k / 8) * (L.bodyH + 0.008 * S);
                const r = evalOuterR(y) + 0.009 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.0085 * S, 0.007 * S, 0.006 * S, 0.0075 * S], 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();

            const clawY = L.bodyH * 0.16;
            const clawR = evalOuterR(clawY) + 0.009 * S;
            const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.3));
            const claw = makeMesh(`flask_base_claw_${i + 1}`, clawGeo, matMetal);
            claw.position.set(c * clawR, clawY, s * clawR);
            claw.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(claw);
            clawGeo.dispose();
        }

        const tagY = L.bodyH * 0.56;
        const tagZ = L.rBelly + 0.016 * S;
        const cordPts = [
            [0, L.bodyH + 0.028 * S, L.rNeck * 1.28],
            [0, L.bodyH * 0.90, evalOuterR(L.bodyH * 0.90) + 0.014 * S],
            [0, L.bodyH * 0.74, Math.max(evalOuterR(L.bodyH * 0.74) + 0.014 * S, tagZ - 0.002 * S)],
            [0, tagY + 0.036 * S, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 10, 6);
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matCork));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.010 * S, 0.004 * S, 2, 2.4);
        const tagMesh = makeMesh('flask_parchment_tag', tagGeo, matParchment);
        tagMesh.position.set(0, tagY, tagZ);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('flask_mana_label_decal', tagMesh, matLabelDecal, [0.058 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.016 * S, 0.005 * S], [0.011 * S, 0.008 * S], [0, 0.007 * S]
        ], 12));
        const sealMesh = makeMesh('flask_wax_seal', sealGeo, matWax);
        sealMesh.position.set(0, tagY + 0.036 * S, tagZ + 0.006 * S);
        sealMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(markNamedPart(sealMesh));
        sealGeo.dispose();
    }

    if (hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyH * 0.54, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.16, 0, -0.10] });

        const ringGeo = new THREE.TorusGeometry(L.rOrbitRing, 0.0055 * S, 8, 32);
        ringGeo.rotateX(Math.PI * 0.5);
        const ringMesh = makeMesh('flask_arcane_orbit_ring', ringGeo, matOrbit, false);
        ringMesh.userData.allowFloat = true;
        ringOffset.add(markNamedPart(ringMesh));
        ringGeo.dispose();

        const moteRaw = new THREE.OctahedronGeometry(0.012 * S, 0);
        moteRaw.scale(0.85, 1.30, 0.85);
        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(moteRaw, true));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const mote = makeMesh(`flask_orbit_mote_${i + 1}`, moteGeo, matCore, false);
            mote.position.set(Math.cos(a) * L.rOrbitRing, 0, Math.sin(a) * L.rOrbitRing);
            mote.userData.allowFloat = true;
            ringOffset.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mana_potion_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}