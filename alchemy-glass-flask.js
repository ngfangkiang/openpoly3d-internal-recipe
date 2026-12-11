// Asset: alchemy_glass_flask | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (alchemical_vessel) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'alchemy_glass_flask',
    name: 'Alchemy Glass Flask',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'alchemy_reagent'],
    sceneTags: ['alchemy', 'potion', 'flask', 'glass', 'elixir', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.35, max: 0.90, step: 0.05 },
        hasBrassCage: { type: 'boolean', group: 'structure', default: true },
        hasParchmentTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Elixir', values: { rarity: 'epic', accentColor: '', fillRatio: 0.72, hasBrassCage: true, hasParchmentTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Vial', values: { rarity: 'common', accentColor: '', fillRatio: 0.45, hasBrassCage: false, hasParchmentTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Philosopher Flask', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, hasBrassCage: true, hasParchmentTag: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Night Brew', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.78, hasBrassCage: true, hasParchmentTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tagged Amber Tonic', values: { rarity: 'rare', accentColor: '#FF9E2C', fillRatio: 0.62, hasBrassCage: false, hasParchmentTag: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alchemy_mortar_pestle', 'alchemist_workbench', 'crystal_mana_vial', 'spellbook_grimoire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        mountPivotAtLocal, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.72);
    const hasBrassCage = options.hasBrassCage !== undefined ? Boolean(options.hasBrassCage) : true;
    const hasParchmentTag = options.hasParchmentTag !== undefined ? Boolean(options.hasParchmentTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasBrassCage, hasParchmentTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { liquid: '#38B86B', meniscus: '#8CF0B0', metal: '#8E99A8', cork: '#A37245', wax: '#9E3840' },
        rare: { liquid: '#2F81F7', meniscus: '#7CC4FF', metal: '#A8B6C8', cork: '#94643B', wax: '#2D5DA8' },
        epic: { liquid: '#A371F7', meniscus: '#D6B8FF', metal: '#D4A24C', cork: '#8B5A32', wax: '#B82E3E' },
        legendary: { liquid: '#FF3B6B', meniscus: '#FF98B0', metal: '#E6B84C', cork: '#7A4A28', wax: '#C93B4B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const meniscusHex = accentColor ? liqHex : pal.meniscus;

    const L = strictLayout({
        S,
        rFoot: 0.095 * S,
        rBelly: 0.152 * S,
        rNeck: 0.044 * S,
        rLip: 0.060 * S,
        bodyH: 0.275 * S,
        neckH: 0.115 * S,
        corkProtrude: 0.058 * S,
        rSeal: 0.017 * S,
        tagW: 0.066 * S,
        tagH: 0.080 * S,
        tagD: 0.008 * S,
        rCrystal: 0.026 * S
    });

    const evalOuterR = (y) => {
        if (y <= L.bodyH) {
            const u = Math.max(0, Math.min(1, y / L.bodyH));
            const baseR = L.rFoot * (1 - u) + L.rNeck * u;
            const bulge = Math.sin(Math.pow(u, 0.78) * Math.PI);
            const peakBase = L.rFoot * 0.62 + L.rNeck * 0.38;
            return baseR + (L.rBelly - peakBase) * bulge;
        }
        const v = Math.max(0, Math.min(1, (y - L.bodyH) / L.neckH));
        if (v <= 0.78) {
            return L.rNeck * (1.0 - 0.05 * Math.sin((v / 0.78) * Math.PI));
        }
        const lipT = (v - 0.78) / 0.22;
        return L.rNeck + (L.rLip - L.rNeck) * Math.sin(lipT * Math.PI * 0.5);
    };

    const matGlass = makeMat('mat_flask_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_flask_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.05,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.32,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_flask_meniscus', 'emissive_core', {
        color: meniscusHex, roughness: 0.10, metalness: 0.08,
        emissive: meniscusHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: meniscusHex, dayEmissiveIntensity: 0.42,
        nightEmissive: meniscusHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCork = makeMat('mat_flask_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_flask_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_flask_leather', 'secondary_trim', {
        color: '#5A3A22', roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matParchment = makeMat('mat_flask_parchment', 'cloth_accent', {
        color: '#F2E6CE', roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_flask_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.44, metalness: 0.02
    });

    const matTagDecal = makeCanvasDecal('mat_flask_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = '#3A2414';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.40, w * 0.18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.65, h * 0.50);
        ctx.lineTo(w * 0.35, h * 0.50);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#B82E3E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.41, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3A2414';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('ELIXIR', w * 0.5, h * 0.73, w - 64);
        ctx.font = 'bold 18px Georgia, serif';
        ctx.fillStyle = '#6E4726';
        ctx.fillText('NO. VII', w * 0.5, h * 0.85, w - 64);
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0, alphaTest: 0.25 });

    const matSealDecal = makeCanvasDecal('mat_flask_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F6D88C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F6D88C';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const r = i % 2 === 0 ? w * 0.28 : w * 0.11;
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.15, clipCircle: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        const m = applied.accentColor ? g : p.meniscus;
        if (matByName.mat_flask_brass) matByName.mat_flask_brass.color.set(p.metal);
        if (matByName.mat_flask_cork) matByName.mat_flask_cork.color.set(p.cork);
        if (matByName.mat_flask_wax) matByName.mat_flask_wax.color.set(p.wax);
        if (matByName.mat_flask_liquid) {
            matByName.mat_flask_liquid.color.set(g);
            setDayEmissive(matByName.mat_flask_liquid, g, 0.32);
            setNightEmissive(matByName.mat_flask_liquid, g, 1.35);
        }
        if (matByName.mat_flask_meniscus) {
            matByName.mat_flask_meniscus.color.set(m);
            setDayEmissive(matByName.mat_flask_meniscus, m, 0.42);
            setNightEmissive(matByName.mat_flask_meniscus, m, 1.55);
        }
    });

    // Primary Outer Glass Vessel (exact evalOuterR sampling)
    const glassPts = [[0, 0]];
    for (let i = 0; i <= 14; i++) {
        const y = (i / 14) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    for (let i = 1; i <= 6; i++) {
        const y = L.bodyH + (i / 6) * L.neckH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push([L.rNeck * 0.84, L.bodyH + L.neckH]);
    glassPts.push([L.rNeck * 0.84, L.bodyH]);
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Opaque Glossy/Emissive Inner Liquid (zero Z-sort flicker, bottom >= 0.016*S)
    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.036 * S) * fillRatio;
    const liqPts = [[0, liqBotY]];
    for (let i = 0; i <= 10; i++) {
        const y = liqBotY + (i / 10) * (liqTopY - liqBotY);
        liqPts.push([evalOuterR(y) * 0.87, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.875;
    const meniscusGeo = makeLatheProfile([
        [0, liqTopY + 0.001 * S],
        [rMeniscus * 0.65, liqTopY + 0.002 * S],
        [rMeniscus, liqTopY + 0.009 * S],
        [rMeniscus * 0.94, liqTopY + 0.010 * S],
        [rMeniscus * 0.60, liqTopY + 0.004 * S],
        [0, liqTopY + 0.003 * S]
    ], 18);
    animGroup.add(makeMesh('flask_liquid_meniscus', meniscusGeo, matMeniscus, false));
    meniscusGeo.dispose();

    // Energy Core Pivot (floating alchemical catalyst crystal + rising bubbles)
    const coreY = Math.min(liqTopY - 0.035 * S, L.bodyH * 0.42);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    });
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0)));
    crystalGeo.scale(0.85, 1.35, 0.85);
    corePivot.add(markNamedPart(makeMesh('flask_core_crystal', crystalGeo, matMeniscus, false)));
    crystalGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.034, 0.34, 0.026, 1.0],
        [2, -0.038, 0.54, -0.020, 0.85],
        [3, 0.014, 0.72, -0.032, 0.72],
        [4, -0.022, 0.28, 0.036, 0.90],
        [5, 0.026, 0.62, 0.018, 0.65]
    ]) {
        const byAbs = Math.min(liqTopY - 0.018 * S, liqBotY + (liqTopY - liqBotY) * byFrac);
        const maxBubR = Math.max(0.01 * S, evalOuterR(byAbs) * 0.65);
        const lenXZ = Math.hypot(bx * S, bz * S);
        const clampScale = lenXZ > maxBubR ? maxBubR / lenXZ : 1.0;
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(bx * S * clampScale, byAbs - coreY, bz * S * clampScale);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    // Sculpted Cork Stopper, Brass Finial Cap & Pull Ring
    const corkBaseY = L.bodyH + L.neckH * 0.42;
    const corkTopY = L.bodyH + L.neckH + L.corkProtrude;
    const corkGeo = makeLatheProfile([
        [0, corkBaseY],
        [L.rNeck * 0.78, corkBaseY],
        [L.rNeck * 0.90, L.bodyH + L.neckH],
        [L.rNeck * 1.12, corkTopY - 0.012 * S],
        [L.rNeck * 0.98, corkTopY],
        [0, corkTopY + 0.005 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.002 * S],
        [L.rNeck * 0.84, corkTopY - 0.002 * S],
        [L.rNeck * 0.76, corkTopY + 0.012 * S],
        [L.rNeck * 0.42, corkTopY + 0.022 * S],
        [0, corkTopY + 0.024 * S]
    ], 12));
    animGroup.add(makeMesh('flask_cork_cap', corkCapGeo, matMetal));
    corkCapGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 14);
    const corkRing = makeMesh('flask_cork_ring', ringGeo, matMetal);
    corkRing.position.set(0, corkTopY + 0.032 * S, 0);
    animGroup.add(corkRing);
    ringGeo.dispose();

    // Neck Collar, Lip Rim, Studs, Rear Carry Loop & Leather Neck Cord
    const collarY0 = L.bodyH + 0.012 * S;
    const collarY1 = L.bodyH + 0.048 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, collarY0],
        [L.rNeck * 1.28, collarY0 + 0.006 * S],
        [L.rNeck * 1.28, collarY1 - 0.006 * S],
        [L.rNeck * 0.96, collarY1]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S],
        [L.rLip * 1.07, L.bodyH + L.neckH - 0.006 * S],
        [L.rLip * 1.07, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('flask_lip_rim', lipRimGeo, matMetal));
    lipRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rNeck * 1.27, (collarY0 + collarY1) * 0.5, Math.sin(a) * L.rNeck * 1.27);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const rearLoopPts = [
        [0, collarY1 - 0.008 * S, -L.rNeck * 1.18],
        [0, collarY1 + 0.016 * S, -L.rNeck * 1.62],
        [0, collarY0 + 0.004 * S, -L.rNeck * 1.66],
        [0, collarY0 + 0.006 * S, -L.rNeck * 1.18]
    ];
    const rearLoopGeo = makeTaperedTube(rearLoopPts, 0.0055 * S, 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('flask_rear_carry_loop', rearLoopGeo, matMetal));
    rearLoopGeo.dispose();

    const cordY = collarY1 + 0.012 * S;
    const cordGeo = new THREE.TorusGeometry(L.rNeck * 1.14, 0.0075 * S, 8, 18);
    cordGeo.rotateX(Math.PI * 0.5);
    const leatherCord = makeMesh('flask_leather_cord', cordGeo, matLeather);
    leatherCord.position.set(0, cordY, 0);
    animGroup.add(markNamedPart(leatherCord));
    cordGeo.dispose();

    const knotGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.005 * S, 1, 2.3);
    const cordKnot = makeMesh('flask_cord_knot', knotGeo, matLeather);
    cordKnot.position.set(L.rNeck * 1.24, cordY, 0.008 * S);
    cordKnot.rotation.z = 0.25;
    animGroup.add(cordKnot);
    knotGeo.dispose();

    // Structure Knob 1: Ornate Brass Cradle & Curved Cage Ribs
    if (hasBrassCage) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rFoot + 0.014 * S, 0],
            [L.rFoot + 0.018 * S, 0.016 * S],
            [evalOuterR(0.030 * S) + 0.009 * S, 0.030 * S],
            [evalOuterR(0.030 * S) + 0.002 * S, 0.030 * S],
            [L.rFoot + 0.002 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('flask_base_plinth', plinthGeo, matMetal)));
        plinthGeo.dispose();

        const eqY = L.bodyH * 0.40;
        const eqR = evalOuterR(eqY) + 0.006 * S;
        const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [eqR - 0.004 * S, eqY - 0.012 * S],
            [eqR + 0.005 * S, eqY - 0.009 * S],
            [eqR + 0.005 * S, eqY + 0.009 * S],
            [eqR - 0.004 * S, eqY + 0.012 * S]
        ], 20));
        animGroup.add(makeMesh('flask_equator_band', eqBandGeo, matMetal));
        eqBandGeo.dispose();

        const claspGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.016 * S + (k / 8) * (L.bodyH + 0.014 * S);
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();

            const clasp = makeMesh(`flask_cage_clasp_${i + 1}`, claspGeo, matMetal);
            clasp.position.set(c * (eqR + 0.004 * S), eqY, s * (eqR + 0.004 * S));
            clasp.rotation.y = Math.atan2(c, s);
            animGroup.add(clasp);
        }
        claspGeo.dispose();
    }

    // Structure Knob 2: Hanging Parchment Alchemy Tag + Circular Wax Seal
    if (hasParchmentTag) {
        const tagYCenter = L.bodyH * 0.58;
        const tagYBot = tagYCenter - L.tagH * 0.5;
        const tagYTop = tagYCenter + L.tagH * 0.5;
        let maxSpanR = 0;
        for (let k = 0; k <= 8; k++) {
            const ySample = tagYBot + (k / 8) * (tagYTop - tagYBot);
            maxSpanR = Math.max(maxSpanR, evalOuterR(ySample));
        }
        const zTag = maxSpanR + (hasBrassCage ? 0.016 * S : 0.010 * S) + L.tagD * 0.5;

        const twinePts = [];
        const twineY0 = cordY;
        const twineY1 = tagYTop - 0.006 * S;
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = twineY0 + (twineY1 - twineY0) * t;
            const zCurve = Math.max(evalOuterR(y) + 0.009 * S, L.rNeck * 1.18 * (1 - t) + zTag * t);
            twinePts.push([0, y, zCurve]);
        }
        const twineGeo = makeTaperedTube(twinePts, 0.0038 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('flask_tag_twine', twineGeo, matLeather));
        twineGeo.dispose();

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.3);
        const tagMesh = makeMesh('flask_parchment_tag', tagGeo, matParchment);
        tagMesh.position.set(0, tagYCenter, zTag);
        tagMesh.rotation.z = -0.04;
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const sealGeo = makeLatheProfile([
            [0, -0.004 * S],
            [L.rSeal, -0.004 * S],
            [L.rSeal * 1.05, 0],
            [L.rSeal * 0.92, 0.0045 * S],
            [0, 0.0045 * S]
        ], 14);
        sealGeo.rotateX(Math.PI * 0.5);
        const sealMesh = makeMesh('flask_wax_seal', sealGeo, matWax);
        sealMesh.position.set(0, cordY - 0.002 * S, L.rNeck * 1.24 + 0.005 * S);
        animGroup.add(markNamedPart(sealMesh));
        sealGeo.dispose();

        mountSurfaceDecal('flask_wax_seal_decal', sealMesh, matSealDecal, [L.rSeal * 1.65, L.rSeal * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flask_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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