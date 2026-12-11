// Asset: elixir_of_sorcery_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup (alchemical_vessel / mage_chibi) | Rig: handheld_showcase
export const meta = {
    id: 'elixir_of_sorcery_bottle',
    name: 'Elixir of Sorcery Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'arcane_buff'],
    sceneTags: ['elixir', 'sorcery', 'potion', 'bottle', 'alchemy', 'arcane', 'magic', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.45, max: 0.90, step: 0.05 },
        hasArcaneCage: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Sorcery Elixir',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.74, hasArcaneCage: true, hasOrbitRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Phial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.50, hasArcaneCage: false, hasOrbitRings: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Archmage Grand Decanter',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasArcaneCage: true, hasOrbitRings: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Astral Night Infusion',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, hasArcaneCage: true, hasOrbitRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Filigree Draught',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.65, hasArcaneCage: true, hasOrbitRings: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['arcane_grimoire_tome', 'crystal_mana_shard', 'alchemist_brewing_cauldron', 'wizard_starlight_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.74);
    const hasArcaneCage = options.hasArcaneCage !== undefined ? Boolean(options.hasArcaneCage) : true;
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasArcaneCage, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { liquid: '#2F6FD6', meniscus: '#6EC8FF', metal: '#B8C4D0', wax: '#3B6FD6', cork: '#9C6B3F', parchment: '#EFE3C8' },
        epic: { liquid: '#7B3FF2', meniscus: '#C49BFF', metal: '#D4A24C', wax: '#C93B4B', cork: '#8B5A32', parchment: '#F3E7CC' },
        legendary: { liquid: '#D92B6B', meniscus: '#FF8A80', metal: '#E6B84C', wax: '#7A2E8C', cork: '#7A4A28', parchment: '#FFF2D6' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const glowHex = resolveHex(accentColor, pal.meniscus);

    const bodyHVal = 0.275 * S;
    const neckHVal = 0.105 * S;
    const rBellyVal = 0.148 * S;
    const liqBotVal = 0.022 * S;
    const liqTopVal = liqBotVal + (bodyHVal - 0.042 * S) * fillRatio;

    const L = strictLayout({
        S,
        rBase: 0.094 * S,
        rBelly: rBellyVal,
        rShoulder: 0.102 * S,
        rNeck: 0.045 * S,
        bodyH: bodyHVal,
        neckH: neckHVal,
        liqBotY: liqBotVal,
        liqTopY: liqTopVal,
        rCore: 0.032 * S,
        rRing1: rBellyVal + 0.056 * S,
        rRing2: rBellyVal + 0.076 * S,
        spinRpm: roleProfile.idleMotion?.spinRpm || 18,
        bobAmp: Math.min(0.008 * S, (roleProfile.idleMotion?.bobAmpMeters || 0.006) * S)
    });

    const matGlass = makeMat('mat_elixir_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_elixir_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.08,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.36,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.36,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_elixir_meniscus', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_elixir_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_elixir_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: 'subtle'
    });
    const matCork = makeMat('mat_elixir_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matParchment = makeMat('mat_elixir_parchment', 'cloth_accent', {
        color: pal.parchment, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTwine = makeMat('mat_elixir_twine', 'cloth_accent', {
        color: '#6E4726', roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
    });
    const matWax = makeMat('mat_elixir_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matRing = makeMat('mat_elixir_orbit_ring', 'emissive_core', {
        color: pal.metal, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
        nightUseAccent: true, aoAxis: 'radial_y'
    });

    const decalTagMat = makeCanvasDecal('mat_elixir_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.strokeRect(w * 0.08, h * 0.07, w * 0.84, h * 0.86);

        ctx.strokeStyle = '#7B3FF2';
        ctx.lineWidth = Math.max(3, w * 0.024);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, w * 0.21, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI / 2;
            const r = i % 2 === 0 ? w * 0.17 : w * 0.07;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.36 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#3E2716';
        ctx.font = `bold ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SORCERY', w * 0.5, h * 0.70, w * 0.74);
        ctx.font = `bold ${Math.round(w * 0.10)}px serif`;
        ctx.fillText('ARCANA IV', w * 0.5, h * 0.83, w * 0.72);
    }, { size: 256, roughness: 0.74, metalness: 0.02 });

    const decalWaxMat = makeCanvasDecal('mat_elixir_wax_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF2D6';
        ctx.lineWidth = Math.max(5, w * 0.05);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFE4A3';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 - Math.PI / 2;
            const r = i % 2 === 0 ? w * 0.27 : w * 0.11;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const lHex = rHex(applied.accentColor, p.liquid);
        const mHex = rHex(applied.accentColor, p.meniscus);
        if (matByName.mat_elixir_brass) matByName.mat_elixir_brass.color.set(p.metal);
        if (matByName.mat_elixir_wax) matByName.mat_elixir_wax.color.set(p.wax);
        if (matByName.mat_elixir_cork) matByName.mat_elixir_cork.color.set(p.cork);
        if (matByName.mat_elixir_parchment) matByName.mat_elixir_parchment.color.set(p.parchment);
        if (matByName.mat_elixir_liquid) {
            matByName.mat_elixir_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_elixir_liquid, lHex, 0.36);
            setNightEmissive(matByName.mat_elixir_liquid, lHex, 1.35);
        }
        if (matByName.mat_elixir_meniscus) {
            matByName.mat_elixir_meniscus.color.set(mHex);
            setDayEmissive(matByName.mat_elixir_meniscus, mHex, 0.48);
            setNightEmissive(matByName.mat_elixir_meniscus, mHex, 1.55);
        }
        if (matByName.mat_elixir_crystal) {
            matByName.mat_elixir_crystal.color.set(mHex);
            setDayEmissive(matByName.mat_elixir_crystal, mHex, 0.42);
            setNightEmissive(matByName.mat_elixir_crystal, mHex, 1.50);
        }
        if (matByName.mat_elixir_orbit_ring) {
            matByName.mat_elixir_orbit_ring.color.set(p.metal);
            setDayEmissive(matByName.mat_elixir_orbit_ring, mHex, 0.24);
            setNightEmissive(matByName.mat_elixir_orbit_ring, mHex, 1.30);
        }
    });

    const glassProfile = [
        [L.rBase, 0.008 * S],
        [L.rBase * 1.08, L.bodyH * 0.12],
        [L.rBelly * 0.96, L.bodyH * 0.28],
        [L.rBelly, L.bodyH * 0.48],
        [L.rBelly * 0.92, L.bodyH * 0.68],
        [L.rShoulder, L.bodyH * 0.86],
        [L.rNeck, L.bodyH],
        [L.rNeck * 0.98, L.bodyH + L.neckH * 0.72],
        [L.rNeck * 1.32, L.bodyH + L.neckH * 0.93],
        [L.rNeck * 1.24, L.bodyH + L.neckH]
    ];

    const evalOuterR = (y) => {
        if (y <= glassProfile[0][1]) return glassProfile[0][0];
        for (let i = 1; i < glassProfile.length; i++) {
            const [r0, y0] = glassProfile[i - 1];
            const [r1, y1] = glassProfile[i];
            if (y <= y1) {
                const t = (y - y0) / Math.max(1e-5, y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return glassProfile[glassProfile.length - 1][0];
    };

    const segBody = lodSeg(18, 12);

    const glassPairs = [
        [0, 0.008 * S],
        ...glassProfile,
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.48],
        [0, L.bodyH + L.neckH * 0.48]
    ];
    const glassGeo = makeLatheProfile(glassPairs, segBody);
    animGroup.add(markNamedPart(makeMesh('elixir_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqPairs = [[0, L.liqBotY]];
    const liqSteps = 6;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.liqBotY + (i / liqSteps) * (L.liqTopY - L.liqBotY);
        const inset = i === 0 ? 0.78 : i === liqSteps ? 0.85 : 0.86;
        liqPairs.push([evalOuterR(y) * inset, y]);
    }
    liqPairs.push([0, L.liqTopY - 0.004 * S]);
    const liqGeo = makeLatheProfile(liqPairs, lodSeg(16, 10));
    animGroup.add(markNamedPart(makeMesh('elixir_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(L.liqTopY) * 0.84;
    const meniscusPts = [];
    const menSeg = lodSeg(16, 10);
    for (let i = 0; i < menSeg; i++) {
        const a = (i / menSeg) * Math.PI * 2;
        meniscusPts.push([Math.cos(a) * rMeniscus * 0.94, L.liqTopY + 0.001 * S, Math.sin(a) * rMeniscus * 0.94]);
    }
    const meniscusGeo = makeTaperedTube(meniscusPts, 0.0065 * S, menSeg, 6, { closed: true });
    animGroup.add(makeMesh('elixir_meniscus_rim', meniscusGeo, matMeniscus, false));
    meniscusGeo.dispose();

    const coreY = L.liqBotY + (L.liqTopY - L.liqBotY) * 0.52;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: L.spinRpm + 6, spinAxis: 'y', bobAmpMeters: L.bobAmp, bobHz: 0.9 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.45],
        [L.rCore, 0],
        [0, L.rCore * 1.45]
    ], 6)));
    corePivot.add(markNamedPart(makeMesh('elixir_core_crystal', coreGeo, matCrystal, false)));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.044, 0.34, 0.032, 1.05],
        [2, -0.048, 0.56, -0.026, 0.88],
        [3, 0.018, 0.74, -0.046, 0.72],
        [4, -0.028, 0.26, 0.045, 0.92],
        [5, 0.052, 0.62, 0.014, 0.65]
    ]) {
        const by = L.liqBotY + (L.liqTopY - L.liqBotY - 0.018 * S) * byFrac;
        const maxR = Math.max(0.016 * S, evalOuterR(by) * 0.72);
        const dist = Math.hypot(bx * S, bz * S);
        const clampScale = dist > maxR ? maxR / dist : 1.0;
        const bub = makeMesh(`elixir_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(bx * S * clampScale, by, bz * S * clampScale);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase * 1.12, 0],
        [L.rBase * 1.14, 0.012 * S],
        [L.rBase * 1.04, 0.024 * S],
        [L.rBase * 0.92, 0.024 * S],
        [0, 0.010 * S]
    ], segBody));
    animGroup.add(markNamedPart(makeMesh('elixir_base_plinth', basePlinthGeo, matBrass)));
    basePlinthGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.94, L.bodyH + 0.008 * S],
        [L.rNeck * 1.32, L.bodyH + 0.014 * S],
        [L.rNeck * 1.36, L.bodyH + 0.032 * S],
        [L.rNeck * 1.28, L.bodyH + 0.050 * S],
        [L.rNeck * 0.94, L.bodyH + 0.052 * S],
        [L.rNeck * 0.94, L.bodyH + 0.008 * S]
    ], lodSeg(14, 10)));
    animGroup.add(markNamedPart(makeMesh('elixir_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.36, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S]
    ], lodSeg(14, 10)));
    animGroup.add(makeMesh('elixir_lip_rim', lipRimGeo, matBrass));
    lipRimGeo.dispose();

    const twinePts = [];
    for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const a = t * Math.PI * 4;
        const y = L.bodyH + 0.048 * S + t * 0.024 * S;
        const r = evalOuterR(y) + 0.006 * S;
        twinePts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
    }
    const twineGeo = makeTaperedTube(twinePts, 0.0048 * S, 20, 6);
    animGroup.add(makeMesh('elixir_neck_twine', twineGeo, matTwine));
    twineGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5) * Math.PI;
        const stud = makeMesh(`elixir_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.34, L.bodyH + 0.032 * S, Math.sin(a) * L.rNeck * 1.34);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const corkOffset = makeOffsetGroup(animGroup, 'elixir_cork_offset', {
        rot: [0.04, 0.14, -0.07],
        pos: [0, L.bodyH + L.neckH * 0.62, 0]
    });
    const corkGeo = makeLatheProfile([
        [0, -L.neckH * 0.24],
        [L.rNeck * 0.76, -L.neckH * 0.24],
        [L.rNeck * 0.84, L.neckH * 0.34],
        [L.rNeck * 1.12, L.neckH * 0.38 + 0.046 * S],
        [L.rNeck * 1.02, L.neckH * 0.38 + 0.060 * S],
        [0, L.neckH * 0.38 + 0.062 * S]
    ], lodSeg(12, 8));
    corkOffset.add(markNamedPart(makeMesh('elixir_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkTopY = L.neckH * 0.38 + 0.058 * S;
    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [L.rNeck * 0.82, corkTopY - 0.004 * S],
        [L.rNeck * 0.72, corkTopY + 0.014 * S],
        [L.rNeck * 0.42, corkTopY + 0.020 * S],
        [0, corkTopY + 0.020 * S]
    ], 10));
    corkOffset.add(makeMesh('elixir_cork_cap', corkCapGeo, matBrass));
    corkCapGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, corkTopY + 0.012 * S],
        [L.rNeck * 0.44, corkTopY + 0.036 * S],
        [0, corkTopY + 0.072 * S]
    ], 6)));
    corkOffset.add(markNamedPart(makeMesh('elixir_cork_finial', finialGeo, matCrystal, false)));
    finialGeo.dispose();

    if (hasArcaneCage) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);

            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.016 * S + (k / 8) * (L.bodyH + 0.008 * S);
                const r = evalOuterR(y) + 0.010 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.0085 * S, 0.0068 * S, 0.0078 * S], 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`elixir_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();

            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.012 * S + (k / 4) * (L.bodyH * 0.24);
                const r = evalOuterR(y) + 0.011 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.013 * S, 0.009 * S, 0.005 * S], 6, 6);
            animGroup.add(makeMesh(`elixir_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();
        }

        const tagH = 0.082 * S;
        const tagW = 0.058 * S;
        const tagD = 0.008 * S;
        const tagY = L.bodyH * 0.58;
        let maxOuterTagR = 0;
        for (let k = 0; k <= 6; k++) {
            const sampleY = tagY - tagH * 0.5 + (k / 6) * tagH;
            maxOuterTagR = Math.max(maxOuterTagR, evalOuterR(sampleY));
        }
        const tagZ = maxOuterTagR + 0.012 * S;

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.4);
        const tagMesh = makeMesh('elixir_rune_tag', tagGeo, matParchment);
        tagMesh.position.set(0, tagY, tagZ);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('elixir_rune_tag_decal', tagMesh, decalTagMat, [tagW * 0.88, tagH * 0.88], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const cordGeo = makeTaperedTube([
            [0, L.bodyH + 0.054 * S, evalOuterR(L.bodyH + 0.054 * S) + 0.006 * S],
            [0, L.bodyH * 0.90, evalOuterR(L.bodyH * 0.90) + 0.014 * S],
            [0, tagY + tagH * 0.44, tagZ]
        ], 0.0038 * S, 8, 6);
        animGroup.add(makeMesh('elixir_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const waxY = tagY + tagH * 0.42;
        const waxSize = 0.034 * S;
        const waxGeo = makeRoundedBox(waxSize, waxSize, 0.011 * S, 0.012 * S, 2, 2.0);
        const waxMesh = makeMesh('elixir_wax_seal', waxGeo, matWax);
        waxMesh.position.set(0, waxY, tagZ + tagD * 0.5 + 0.004 * S);
        animGroup.add(markNamedPart(waxMesh));
        waxGeo.dispose();

        mountSurfaceDecal('elixir_wax_seal_decal', waxMesh, decalWaxMat, [waxSize * 0.78, waxSize * 0.78], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const backY = L.bodyH * 0.76;
        const backZ = -(evalOuterR(backY) + 0.011 * S);
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.008 * S, 2, 2.2));
        const claspMesh = makeMesh('elixir_back_clasp', claspGeo, matBrass);
        claspMesh.position.set(0, backY, backZ);
        animGroup.add(claspMesh);
        claspGeo.dispose();

        for (const [ti, sx] of [[1, -1], [2, 1]]) {
            const tailPts = [];
            for (let k = 0; k <= 5; k++) {
                const t = k / 5;
                const y = L.bodyH + 0.050 * S - t * 0.095 * S;
                const r = evalOuterR(y) + 0.009 * S;
                const a = Math.PI + sx * (0.14 + t * 0.22);
                tailPts.push([Math.sin(a) * r, y, Math.cos(a) * r]);
            }
            const tailGeo = makeTaperedTube(tailPts, [0.0042 * S, 0.0032 * S], 8, 5);
            animGroup.add(makeMesh(`elixir_back_twine_tail_${ti}`, tailGeo, matTwine));
            tailGeo.dispose();
        }
    }

    if (hasOrbitRings) {
        const ringY = L.bodyH * 0.50;
        const ringSeg = lodSeg(26, 16);
        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));

        const buildOrbitRing = (idx, radius, tiltRot, rpm) => {
            const pivot = mountPivotAtLocal(`ring_${idx}_pivot`, animGroup, [0, ringY, 0], {
                role: 'vfx_spinner',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                idleMotion: { spinRpm: rpm, spinAxis: 'y', bobAmpMeters: L.bobAmp * 0.7, bobHz: 0.75 }
            });
            const off = makeOffsetGroup(pivot, `ring_${idx}_offset`, { rot: tiltRot });
            const pts = [];
            for (let i = 0; i < ringSeg; i++) {
                const a = (i / ringSeg) * Math.PI * 2;
                pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
            }
            const rGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, 0.0052 * S, ringSeg, 6, { closed: true, profile: 'strap' }));
            const rMesh = makeMesh(`elixir_orbit_ring_${idx}`, rGeo, matRing, false);
            rMesh.userData.allowFloat = true;
            off.add(markNamedPart(rMesh));
            rGeo.dispose();

            for (let m = 0; m < 2; m++) {
                const a = m * Math.PI + idx * 0.8;
                const mote = makeMesh(`elixir_orbit_mote_${idx}_${m + 1}`, moteGeo, matCrystal, false);
                mote.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
                mote.userData.allowFloat = true;
                off.add(mote);
            }
        };

        buildOrbitRing(1, L.rRing1, [0.34, 0, 0.22], L.spinRpm);
        buildOrbitRing(2, L.rRing2, [-0.28, 0.50, -0.24], -L.spinRpm * 0.75);
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_elixir_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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