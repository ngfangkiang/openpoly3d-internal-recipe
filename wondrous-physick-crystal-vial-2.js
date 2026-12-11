// Asset: wondrous_physick_crystal_vial | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Faceted alchemical crystal flask with dual submerged crystal tears, gilded filigree cage, and hanging wax-seal tag.
// Rig: handheld_showcase (core_pivot energy_core) | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'wondrous_physick_crystal_vial',
    name: 'Wondrous Physick Crystal Vial',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'flask', 'vial', 'crystal', 'physick', 'alchemy', 'elixir', 'fantasy', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.45, max: 0.88, step: 0.05 },
        hasFiligreeCage: { type: 'boolean', group: 'structure', default: true },
        hasSealTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Physick',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.74, hasFiligreeCage: true, hasSealTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Crystal Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.50, hasFiligreeCage: false, hasSealTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Chalice',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasFiligreeCage: true, hasSealTag: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Celestial Night Brew',
            values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, hasFiligreeCage: true, hasSealTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Tear Draught',
            values: { rarity: 'epic', accentColor: '#FF3B6B', fillRatio: 0.65, hasFiligreeCage: false, hasSealTag: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['crimson_tear_flask', 'cerulean_mana_decanter', 'alchemist_crystal_mortar', 'gilded_apothecary_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.88, 0.74);
    const hasFiligreeCage = options.hasFiligreeCage !== undefined ? Boolean(options.hasFiligreeCage) : true;
    const hasSealTag = options.hasSealTag !== undefined ? Boolean(options.hasSealTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasFiligreeCage, hasSealTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { liquid: '#2F81F7', tear: '#8FD3F4', metal: '#B8C4D0', darkMetal: '#485260', wax: '#2F6FD6', glass: '#D8F3FF' },
        epic: { liquid: '#A371F7', tear: '#F2B8FF', metal: '#C8A85A', darkMetal: '#4A3F55', wax: '#9E2A58', glass: '#E5DCFF' },
        legendary: { liquid: '#FF9E2C', tear: '#FFF1A8', metal: '#D4A24C', darkMetal: '#543D24', wax: '#C93B4B', glass: '#E6F5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const tearHex = resolveHex(accentColor, pal.tear);

    const L = strictLayout({
        S,
        rFoot: 0.086 * S,
        footH: 0.040 * S,
        bodyBotY: 0.036 * S,
        rBelly: 0.142 * S,
        bodyH: 0.275 * S,
        rNeck: 0.044 * S,
        neckH: 0.094 * S,
        coreY: 0.168 * S,
        rTear: 0.024 * S,
        tagW: 0.056 * S,
        tagH: 0.072 * S,
        tagD: 0.009 * S,
        rSeal: 0.015 * S
    });

    const neckBotY = L.bodyBotY + L.bodyH;
    const neckTopY = neckBotY + L.neckH;

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.bodyBotY) / L.bodyH));
        const baseR = L.rFoot * 0.84 * (1 - u) + L.rNeck * u;
        const bulge = (L.rBelly - baseR) * Math.sin(Math.pow(u, 0.84) * Math.PI);
        return baseR + Math.max(0, bulge);
    };

    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_vial_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.30 : 0.30,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.30,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matTear = makeMat('mat_crystal_tear', 'emissive_core', {
        color: tearHex, roughness: 0.10, metalness: 0.18,
        emissive: tearHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: tearHex, dayEmissiveIntensity: 0.45,
        nightEmissive: tearHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBronze = makeMat('mat_vial_bronze', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matDarkMetal = makeMat('mat_vial_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: '#8E5E35', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matParchment = makeMat('mat_vial_parchment', 'cloth_accent', {
        color: '#F2E4C8', roughness: 0.78, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_vial_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.42, metalness: 0.04, microKind: 'leather'
    });

    const matTagDecal = makeCanvasDecal('decal_physick_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.quadraticCurveTo(w * 0.68, h * 0.46, w * 0.5, h * 0.58);
        ctx.quadraticCurveTo(w * 0.32, h * 0.46, w * 0.5, h * 0.22);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#4A2E19';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('PHYSICK', w * 0.5, h * 0.76, w - 56);
        ctx.font = 'bold 18px serif';
        ctx.fillText('ELIXIR II', w * 0.5, h * 0.87, w - 56);
    }, { width: 256, height: 320, roughness: 0.76, metalness: 0.04 });

    const matSealDecal = makeCanvasDecal('decal_wax_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F6D58E';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F6D58E';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.62, h * 0.54);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.38, h * 0.54);
        ctx.closePath();
        ctx.fill();
    }, { size: 128, clipCircle: true, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const gLiq = rHex(applied.accentColor, p.liquid);
        const gTear = rHex(applied.accentColor, p.tear);
        if (matByName.mat_vial_glass) matByName.mat_vial_glass.color.set(p.glass);
        if (matByName.mat_vial_bronze) matByName.mat_vial_bronze.color.set(p.metal);
        if (matByName.mat_vial_dark_metal) matByName.mat_vial_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_vial_wax) matByName.mat_vial_wax.color.set(p.wax);
        if (matByName.mat_vial_liquid) {
            matByName.mat_vial_liquid.color.set(gLiq);
            setDayEmissive(matByName.mat_vial_liquid, gLiq, 0.30);
            setNightEmissive(matByName.mat_vial_liquid, gLiq, 1.30);
        }
        if (matByName.mat_crystal_tear) {
            matByName.mat_crystal_tear.color.set(gTear);
            setDayEmissive(matByName.mat_crystal_tear, gTear, 0.45);
            setNightEmissive(matByName.mat_crystal_tear, gTear, 1.55);
        }
    });

    // 1. Pedestal Base & Stepped Foot Ring
    const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 1.03, 0.012 * S],
        [L.rFoot * 0.88, 0.022 * S],
        [L.rFoot * 0.78, L.footH],
        [0, L.footH]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('vial_pedestal_base', pedestalGeo, matBronze)));
    pedestalGeo.dispose();

    const baseCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyBotY - 0.004 * S],
        [L.rFoot * 0.90, L.bodyBotY - 0.002 * S],
        [evalOuterR(L.bodyBotY + 0.022 * S) + 0.006 * S, L.bodyBotY + 0.022 * S],
        [evalOuterR(L.bodyBotY + 0.022 * S) - 0.003 * S, L.bodyBotY + 0.022 * S],
        [0, L.bodyBotY + 0.006 * S]
    ], 12));
    animGroup.add(makeMesh('vial_pedestal_ring', baseCupGeo, matDarkMetal));
    baseCupGeo.dispose();

    // 2. Faceted Outer Crystal Glass Vessel
    const glassPts = [[0, L.bodyBotY]];
    for (let i = 0; i <= 10; i++) {
        const y = L.bodyBotY + (i / 10) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck * 0.98, neckBotY + L.neckH * 0.72],
        [L.rNeck * 1.32, neckTopY],
        [L.rNeck * 0.84, neckTopY],
        [L.rNeck * 0.84, neckBotY]
    );
    const glassGeo = makeLatheProfile(glassPts, 12);
    animGroup.add(markNamedPart(makeMesh('vial_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 3. Inner Opaque Luminous Physick Liquid + Surface Meniscus
    const liqBotY = L.bodyBotY + 0.016 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.036 * S) * fillRatio;
    const liqPts = [[0, liqBotY]];
    for (let i = 0; i <= 8; i++) {
        const y = liqBotY + (i / 8) * (liqTopY - liqBotY);
        liqPts.push([evalOuterR(y) * 0.84, y]);
    }
    liqPts.push([0, liqTopY - 0.004 * S]);
    const liqGeo = makeLatheProfile(liqPts, 14);
    animGroup.add(markNamedPart(makeMesh('vial_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.84;
    const meniscusGeo = makeLatheProfile([
        [0, liqTopY - 0.003 * S],
        [rMeniscus * 0.72, liqTopY - 0.001 * S],
        [rMeniscus, liqTopY + 0.006 * S],
        [rMeniscus * 0.92, liqTopY + 0.007 * S],
        [0, liqTopY - 0.001 * S]
    ], 14);
    animGroup.add(makeMesh('vial_liquid_meniscus', meniscusGeo, matTear, false));
    meniscusGeo.dispose();

    // 4. Core Pivot (energy_core) — Twin Submerged Faceted Crystal Tears & Rising Bubbles
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.75 }
    });

    const tearGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rTear * 1.45],
        [L.rTear * 0.96, -L.rTear * 0.35],
        [L.rTear * 0.78, L.rTear * 0.48],
        [0, L.rTear * 1.75]
    ], 6)));
    const tearPrimary = markNamedPart(makeMesh('vial_crystal_tear_primary', tearGeo, matTear, false));
    tearPrimary.position.set(-0.022 * S, 0.008 * S, 0.012 * S);
    tearPrimary.rotation.set(0.12, 0.4, -0.18);
    corePivot.add(tearPrimary);

    const tearSecondary = makeMesh('vial_crystal_tear_secondary', tearGeo, matTear, false);
    tearSecondary.position.set(0.026 * S, -0.014 * S, -0.014 * S);
    tearSecondary.rotation.set(-0.15, -0.6, 0.22);
    tearSecondary.scale.setScalar(0.76);
    corePivot.add(tearSecondary);
    tearGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.036, 0.032, 0.020, 0.95],
        [2, -0.034, -0.026, -0.024, 0.80],
        [3, 0.008, 0.044, -0.032, 0.68]
    ]) {
        const bub = makeMesh(`vial_elixir_bubble_${bi}`, bubbleGeo, matTear, false);
        const clampedLocalY = Math.min(liqTopY - 0.018 * S - L.coreY, by * S);
        bub.position.set(bx * S, Math.max(liqBotY + 0.016 * S - L.coreY, clampedLocalY), bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    // 5. Cork Stopper, Neck Collar, Pouring Rim, Crown Finial & Back-3/4 Clasp Loop
    const corkGeo = makeLatheProfile([
        [0, neckBotY + L.neckH * 0.42],
        [L.rNeck * 0.80, neckBotY + L.neckH * 0.42],
        [L.rNeck * 1.04, neckTopY + 0.052 * S],
        [0, neckTopY + 0.058 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('vial_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, neckBotY + 0.008 * S],
        [L.rNeck * 1.32, neckBotY + 0.014 * S],
        [L.rNeck * 1.32, neckBotY + 0.044 * S],
        [L.rNeck * 0.98, neckBotY + 0.050 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('vial_neck_collar', neckCollarGeo, matBronze)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, neckTopY - 0.012 * S],
        [L.rNeck * 1.38, neckTopY - 0.006 * S],
        [L.rNeck * 1.38, neckTopY + 0.009 * S],
        [L.rNeck * 0.88, neckTopY + 0.009 * S]
    ], 14));
    animGroup.add(makeMesh('vial_lip_rim', lipRimGeo, matBronze));
    lipRimGeo.dispose();

    const stopperCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, neckTopY + 0.052 * S],
        [L.rNeck * 0.88, neckTopY + 0.052 * S],
        [L.rNeck * 0.98, neckTopY + 0.068 * S],
        [L.rNeck * 0.56, neckTopY + 0.082 * S],
        [0, neckTopY + 0.082 * S]
    ], 10));
    animGroup.add(makeMesh('vial_stopper_crown', stopperCrownGeo, matBronze));
    stopperCrownGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, neckTopY + 0.078 * S],
        [L.rNeck * 0.44, neckTopY + 0.096 * S],
        [0, neckTopY + 0.128 * S]
    ], 6)));
    animGroup.add(makeMesh('vial_stopper_gem', crownGemGeo, matTear, false));
    crownGemGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`vial_collar_stud_${i + 1}`, studGeo, matBronze);
        stud.position.set(Math.cos(a) * L.rNeck * 1.30, neckBotY + 0.029 * S, Math.sin(a) * L.rNeck * 1.30);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const loopPts = [];
    for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const a = -Math.PI * 0.5 + t * Math.PI * 2;
        const rLoop = 0.022 * S;
        loopPts.push([0, neckBotY + 0.028 * S + Math.sin(a) * rLoop, -L.rNeck * 1.24 - rLoop * 0.95 - Math.cos(a) * rLoop]);
    }
    const loopGeo = makeTaperedTube(loopPts, 0.0055 * S, 12, 6, { closed: true });
    animGroup.add(makeMesh('vial_rear_clasp_loop', loopGeo, matBronze));
    loopGeo.dispose();

    // 6. Optional Gilded Filigree Cage, Base Claws & Equatorial Gem Band
    if (hasFiligreeCage) {
        const waistY = L.bodyBotY + L.bodyH * 0.45;
        const rWaist = evalOuterR(waistY) + 0.008 * S;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rWaist - 0.003 * S, waistY - 0.011 * S],
            [rWaist + 0.006 * S, waistY - 0.008 * S],
            [rWaist + 0.006 * S, waistY + 0.008 * S],
            [rWaist - 0.003 * S, waistY + 0.011 * S]
        ], 12));
        animGroup.add(markNamedPart(makeMesh('vial_waist_band', bandGeo, matBronze)));
        bandGeo.dispose();

        const eqGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);

            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = L.bodyBotY + 0.006 * S + (k / 8) * (L.bodyH + 0.024 * S);
                const r = (y <= neckBotY ? evalOuterR(y) : L.rNeck * 1.16) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0068 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_filigree_rib_${i + 1}`, ribGeo, matBronze));
            ribGeo.dispose();

            const clawPts = [
                [c * (L.rFoot * 0.96), 0.008 * S, s * (L.rFoot * 0.96)],
                [c * (evalOuterR(L.bodyBotY + 0.020 * S) + 0.014 * S), L.bodyBotY + 0.020 * S, s * (evalOuterR(L.bodyBotY + 0.020 * S) + 0.014 * S)],
                [c * (evalOuterR(L.bodyBotY + 0.058 * S) + 0.009 * S), L.bodyBotY + 0.058 * S, s * (evalOuterR(L.bodyBotY + 0.058 * S) + 0.009 * S)]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.010 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_base_claw_${i + 1}`, clawGeo, matDarkMetal));
            clawGeo.dispose();

            const eqGem = makeMesh(`vial_waist_gem_${i + 1}`, eqGemGeo, matTear, false);
            eqGem.position.set(c * (rWaist + 0.009 * S), waistY, s * (rWaist + 0.009 * S));
            eqGem.rotation.y = -ang;
            eqGem.scale.set(0.65, 1.15, 0.65);
            animGroup.add(eqGem);
        }
        eqGemGeo.dispose();
    }

    // 7. Optional Hanging Apothecary Seal Tag (Staggered at 0 deg +Z, Full-Span Clearance)
    if (hasSealTag) {
        const tagCenterY = L.bodyBotY + L.bodyH * 0.56;
        const tagBotY = tagCenterY - L.tagH * 0.5;
        const tagTopY = tagCenterY + L.tagH * 0.5;
        let maxTagSpanR = 0;
        for (let k = 0; k <= 8; k++) {
            const ySample = tagBotY + (k / 8) * (tagTopY - tagBotY);
            maxTagSpanR = Math.max(maxTagSpanR, evalOuterR(ySample));
        }
        const tagZ = maxTagSpanR + L.tagD * 0.5 + (hasFiligreeCage ? 0.015 * S : 0.010 * S);

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('vial_apothecary_tag', tagGeo, matParchment));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('vial_tag_crest_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const cordPts = [];
        const cordStartY = neckBotY + 0.028 * S;
        const cordEndY = tagTopY - 0.004 * S;
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = cordStartY + (cordEndY - cordStartY) * t;
            const rGlass = y <= neckBotY ? evalOuterR(y) : L.rNeck * 1.24;
            const zLine = L.rNeck * 1.26 + (tagZ - L.rNeck * 1.26) * t;
            cordPts.push([0, y, Math.max(zLine, rGlass + 0.008 * S)]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 8, 6);
        animGroup.add(makeMesh('vial_tag_cord', cordGeo, matDarkMetal));
        cordGeo.dispose();

        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSeal, 0],
            [L.rSeal * 0.96, 0.005 * S],
            [L.rSeal * 0.78, 0.006 * S],
            [0, 0.004 * S]
        ], 12));
        const sealMesh = makeMesh('vial_wax_seal', sealGeo, matWax);
        sealMesh.rotation.x = Math.PI * 0.5;
        sealMesh.position.set(L.tagW * 0.34, tagBotY + L.rSeal * 0.65, tagZ + L.tagD * 0.5 + 0.001 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        mountSurfaceDecal('vial_wax_seal_emblem', sealMesh, matSealDecal, [L.rSeal * 1.65, L.rSeal * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0035, conformToSurface: false, parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_vial_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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