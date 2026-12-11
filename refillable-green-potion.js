// Asset: refillable_green_potion | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup (alchemical_vessel) | Rig: handheld_showcase (core_pivot + hinged bail lid_pivot)
// Features: Opaque glowing green elixir + meniscus + bubbles, hinged refillable bail-top stopper, brass cage & graduated refill gauge, leather waist sling, hanging apothecary tag

export const meta = {
    id: 'refillable_green_potion',
    name: 'Refillable Green Potion',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'refillable_vessel'],
    sceneTags: ['potion', 'elixir', 'green', 'refillable', 'flask', 'alchemy', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        brewGrade: { type: 'select', group: 'style', default: 'emerald_vitality', options: ['emerald_vitality', 'venom_extract', 'jade_elixir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.15, max: 0.92, step: 0.05 },
        hasRefillHarness: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Vitality Flask', values: { brewGrade: 'emerald_vitality', accentColor: '', fillRatio: 0.78, hasRefillHarness: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Charge Travel Vial', values: { brewGrade: 'venom_extract', accentColor: '', fillRatio: 0.25, hasRefillHarness: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Refilled Carafe', values: { brewGrade: 'jade_elixir', accentColor: '', fillRatio: 0.92, hasRefillHarness: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Night Brew', values: { brewGrade: 'emerald_vitality', accentColor: '#2BFF88', fillRatio: 0.80, hasRefillHarness: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Apothecary Flask', values: { brewGrade: 'jade_elixir', accentColor: '#66FFAA', fillRatio: 0.62, hasRefillHarness: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['alchemist_refill_funnel', 'emerald_mana_vial', 'leather_potion_bandolier', 'healing_herb_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const brewGrade = pick(options.brewGrade, ['emerald_vitality', 'venom_extract', 'jade_elixir'], 'emerald_vitality');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.15, 0.92, 0.78);
    const hasRefillHarness = options.hasRefillHarness !== undefined ? Boolean(options.hasRefillHarness) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ brewGrade, accentColor, fillRatio, hasRefillHarness, nightMode, scale: S });

    const rarityMap = { venom_extract: 'rare', emerald_vitality: 'epic', jade_elixir: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[brewGrade] || 'epic'
    });

    const PALETTES = {
        emerald_vitality: { liquid: '#28C76F', foam: '#8BFFB8', core: '#5EFFA8', brass: '#D4A24C', leather: '#5A3A22', cork: '#9C6B3F', wax: '#C93B4B' },
        venom_extract: { liquid: '#4CAF28', foam: '#B8FF5C', core: '#9BFF3B', brass: '#7E8A78', leather: '#3F342A', cork: '#855C38', wax: '#6A3A8C' },
        jade_elixir: { liquid: '#18B89A', foam: '#80FFE6', core: '#42FFDF', brass: '#E2B857', leather: '#4D3324', cork: '#A67546', wax: '#D4523A' }
    };
    const pal = PALETTES[brewGrade] || PALETTES.emerald_vitality;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rBelly: 0.148 * S,
        bodyH: 0.275 * S,
        neckH: 0.105 * S,
        rNeck: 0.048 * S,
        liqBotY: 0.018 * S,
        hingeY: (0.275 + 0.032) * S,
        coreY: 0.115 * S,
        tagW: 0.062 * S,
        tagH: 0.080 * S,
        tagD: 0.008 * S,
        rCarryRing: 0.024 * S
    });

    const matGlass = makeMat('mat_potion_glass', 'glass_clear', {
        color: '#D8FFF0', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_potion_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.05,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.32,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_potion_meniscus', 'emissive_core', {
        color: pal.foam, roughness: 0.16, metalness: 0.04,
        emissive: pal.foam, emissiveIntensity: nightMode ? 1.35 : 0.42,
        dayEmissive: pal.foam, dayEmissiveIntensity: 0.42,
        nightEmissive: pal.foam, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_potion_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.22,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.75 : 0.55,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.55,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matCork = makeMat('mat_potion_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_potion_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_potion_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matParchment = makeMat('mat_potion_parchment', 'secondary_trim', {
        color: '#F3E5C8', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_potion_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.44, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_potion_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5E7CC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88);
        ctx.fillStyle = '#248A52';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.18);
        ctx.bezierCurveTo(w * 0.70, h * 0.40, w * 0.68, h * 0.56, w * 0.50, h * 0.56);
        ctx.bezierCurveTo(w * 0.32, h * 0.56, w * 0.30, h * 0.40, w * 0.50, h * 0.18);
        ctx.fill();
        ctx.fillStyle = '#B8FFD8';
        ctx.beginPath();
        ctx.arc(w * 0.44, h * 0.42, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4A2E18';
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('REFILL', w * 0.50, h * 0.71, w * 0.76);
        ctx.fillStyle = '#248A52';
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.fillText('HP +100%', w * 0.50, h * 0.84, w * 0.76);
    }, { width: 256, height: 320, roughness: 0.78, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.brewGrade] || PALETTES.emerald_vitality;
        const g = rHex(applied.accentColor, p.liquid);
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_potion_brass) matByName.mat_potion_brass.color.set(p.brass);
        if (matByName.mat_potion_leather) matByName.mat_potion_leather.color.set(p.leather);
        if (matByName.mat_potion_cork) matByName.mat_potion_cork.color.set(p.cork);
        if (matByName.mat_potion_wax) matByName.mat_potion_wax.color.set(p.wax);
        if (matByName.mat_potion_liquid) {
            matByName.mat_potion_liquid.color.set(g);
            setDayEmissive(matByName.mat_potion_liquid, g, 0.32);
            setNightEmissive(matByName.mat_potion_liquid, g, 1.15);
        }
        if (matByName.mat_potion_meniscus) {
            matByName.mat_potion_meniscus.color.set(p.foam);
            setDayEmissive(matByName.mat_potion_meniscus, p.foam, 0.42);
            setNightEmissive(matByName.mat_potion_meniscus, p.foam, 1.35);
        }
        if (matByName.mat_potion_core) {
            matByName.mat_potion_core.color.set(c);
            setDayEmissive(matByName.mat_potion_core, c, 0.55);
            setNightEmissive(matByName.mat_potion_core, c, 1.75);
        }
    });

    const evalBodyR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        const belly = Math.sin(Math.pow(u, 0.82) * Math.PI);
        const baseBlend = (1 - u) * (L.rBelly * 0.60) + u * L.rNeck;
        return baseBlend + (L.rBelly - baseBlend) * Math.pow(belly, 0.85) * 0.88;
    };

    const evalOuterR = (y) => {
        if (y <= L.bodyH) return evalBodyR(y);
        const v = Math.max(0, Math.min(1, (y - L.bodyH) / L.neckH));
        return L.rNeck * (1.0 + 0.30 * Math.pow(v, 2.2));
    };

    // Primary: Outer Glass Flask
    const glassPts = [[0, 0]];
    for (let i = 0; i <= 12; i++) {
        const y = (i / 12) * L.bodyH;
        glassPts.push([evalBodyR(y), y]);
    }
    glassPts.push(
        [L.rNeck, L.bodyH + L.neckH * 0.65],
        [L.rNeck * 1.14, L.bodyH + L.neckH * 0.86],
        [L.rNeck * 1.30, L.bodyH + L.neckH],
        [L.rNeck * 0.86, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.20]
    );
    const glassGeo = makeLatheProfile(glassPts, lodSeg(20, 14));
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Primary: Opaque Glowing Green Liquid + Meniscus
    const liqTopY = L.liqBotY + (L.bodyH - 0.036 * S) * fillRatio;
    const liqPts = [[0, L.liqBotY]];
    for (let i = 0; i <= 8; i++) {
        const y = L.liqBotY + (i / 8) * (liqTopY - L.liqBotY);
        liqPts.push([evalBodyR(y) * 0.85, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, lodSeg(18, 12));
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalBodyR(liqTopY) * 0.855;
    const meniscusGeo = makeLatheProfile([
        [0, liqTopY - 0.002 * S],
        [rMeniscus * 0.96, liqTopY - 0.002 * S],
        [rMeniscus, liqTopY + 0.004 * S],
        [rMeniscus * 0.82, liqTopY + 0.007 * S],
        [0, liqTopY + 0.003 * S]
    ], lodSeg(16, 12));
    animGroup.add(markNamedPart(makeMesh('flask_liquid_meniscus', meniscusGeo, matMeniscus, false)));
    meniscusGeo.dispose();

    // Animated Energy Core Crystal inside Elixir (core_pivot)
    const coreYClamped = Math.min(L.coreY, liqTopY - 0.022 * S);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, Math.max(L.liqBotY + 0.028 * S, coreYClamped), 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.1 }
    });
    const rawCoreGeo = makeLatheProfile([
        [0, -0.028 * S], [0.022 * S, 0], [0, 0.032 * S]
    ], 6);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo));
    corePivot.add(markNamedPart(makeMesh('flask_core_crystal', coreGeo, matCrystal, false)));
    coreGeo.dispose();

    // Rising Effervescent Bubbles inside Liquid
    const rBubble = 0.012 * S;
    const bubbleGeo = new THREE.SphereGeometry(rBubble, 8, 6);
    for (const [bi, bx, byFrac, bz, bScale] of [
        [1, 0.034, 0.36, 0.024, 1.0],
        [2, -0.036, 0.56, -0.020, 0.85],
        [3, 0.018, 0.74, -0.030, 0.72],
        [4, -0.022, 0.28, 0.032, 0.90]
    ]) {
        const by = L.liqBotY + (liqTopY - L.liqBotY - 0.014 * S) * byFrac;
        const maxBubR = Math.max(0.010 * S, evalBodyR(by) * 0.65);
        const distXZ = Math.hypot(bx * S, bz * S);
        const clampRatio = distXZ > maxBubR ? maxBubR / distXZ : 1.0;
        const bub = makeMesh(`flask_elixir_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(bx * S * clampRatio, Math.max(L.liqBotY + 0.014 * S, by), bz * S * clampRatio);
        bub.scale.setScalar(bScale);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // Secondary: Neck Collar, Refill Pouring Lip Rim & Rear Hinge Knuckle
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.bodyH + 0.012 * S],
        [L.rNeck * 1.28, L.bodyH + 0.016 * S],
        [L.rNeck * 1.28, L.bodyH + 0.048 * S],
        [L.rNeck * 0.98, L.bodyH + 0.052 * S]
    ], lodSeg(16, 12)));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.88, L.bodyH + L.neckH - 0.014 * S],
        [L.rNeck * 1.35, L.bodyH + L.neckH - 0.008 * S],
        [L.rNeck * 1.35, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.008 * S]
    ], lodSeg(16, 12)));
    animGroup.add(markNamedPart(makeMesh('flask_lip_rim', lipRingGeo, matBrass)));
    lipRingGeo.dispose();

    const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.024 * S, 0.005 * S, 2, 2.4));
    const hingeKnuckle = makeMesh('flask_hinge_knuckle', hingeKnuckleGeo, matBrass);
    hingeKnuckle.position.set(0, L.hingeY, -L.rNeck * 1.26);
    animGroup.add(markNamedPart(hingeKnuckle));
    hingeKnuckleGeo.dispose();

    const rStud = 0.0085 * S;
    const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.26, L.bodyH + 0.032 * S, Math.sin(a) * L.rNeck * 1.26);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Articulated Refillable Bail-Top Stopper (lid_pivot at rear collar hinge, -X opens upward)
    const hingeZ = -L.rNeck * 1.34;
    const lidPivot = mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, hingeZ], {
        role: 'hinge_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] }
    });
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
    const stopperCenterZ = -hingeZ;
    const stopperBaseY = L.bodyH + L.neckH * 0.48 - L.hingeY;
    const stopperTopY = L.bodyH + L.neckH + 0.058 * S - L.hingeY;

    const corkGeo = makeLatheProfile([
        [0, stopperBaseY],
        [L.rNeck * 0.78, stopperBaseY],
        [L.rNeck * 1.06, stopperTopY],
        [0, stopperTopY + 0.006 * S]
    ], lodSeg(14, 10));
    const corkMesh = makeMesh('flask_cork_stopper', corkGeo, matCork);
    corkMesh.position.set(0, 0, stopperCenterZ);
    lidOffset.add(markNamedPart(corkMesh));
    corkGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, stopperTopY - 0.002 * S],
        [L.rNeck * 1.12, stopperTopY - 0.002 * S],
        [L.rNeck * 1.14, stopperTopY + 0.014 * S],
        [L.rNeck * 0.68, stopperTopY + 0.026 * S],
        [0, stopperTopY + 0.028 * S]
    ], lodSeg(14, 10)));
    const capMesh = makeMesh('flask_stopper_cap', capGeo, matBrass);
    capMesh.position.set(0, 0, stopperCenterZ);
    lidOffset.add(markNamedPart(capMesh));
    capGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.3));
    const finialMesh = makeMesh('flask_stopper_finial', finialGeo, matBrass);
    finialMesh.position.set(0, stopperTopY + 0.032 * S, stopperCenterZ);
    lidOffset.add(markNamedPart(finialMesh));
    finialGeo.dispose();

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const bailPts = [
            [sgn * 0.014 * S, 0, 0],
            [sgn * L.rNeck * 1.38, 0.014 * S, stopperCenterZ * 0.45],
            [sgn * L.rNeck * 1.42, stopperTopY * 0.65, stopperCenterZ * 0.92],
            [sgn * L.rNeck * 1.06, stopperTopY + 0.008 * S, stopperCenterZ]
        ];
        const bailGeo = makeTaperedTube(bailPts, 0.0055 * S, 10, 6, { profile: 'round' });
        lidOffset.add(makeMesh(`flask_bail_arm_${sideTag}`, bailGeo, matBrass));
        bailGeo.dispose();
    }

    // Structure Toggle: Brass Refill Harness, Leather Sling, Graduated Gauge & Apothecary Tag
    if (hasRefillHarness) {
        const footCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBelly * 0.66, 0],
            [L.rBelly * 0.72, 0.026 * S],
            [L.rBelly * 0.64, 0.030 * S],
            [L.rBelly * 0.58, 0.012 * S],
            [0, 0.010 * S]
        ], lodSeg(18, 12)));
        animGroup.add(markNamedPart(makeMesh('flask_base_cup', footCupGeo, matBrass)));
        footCupGeo.dispose();

        // Conformed Leather Waist Sling (hugs belly strictly outside glass)
        const beltY0 = L.bodyH * 0.34;
        const beltY1 = L.bodyH * 0.52;
        const beltPts = [];
        for (let i = 0; i <= 4; i++) {
            const y = beltY0 + (i / 4) * (beltY1 - beltY0);
            beltPts.push([evalBodyR(y) + 0.011 * S, y]);
        }
        for (let i = 4; i >= 0; i--) {
            const y = beltY0 + (i / 4) * (beltY1 - beltY0);
            beltPts.push([evalBodyR(y) + 0.004 * S, y]);
        }
        beltPts.push(beltPts[0]);
        const beltGeo = makeLatheProfile(beltPts, lodSeg(20, 14));
        animGroup.add(markNamedPart(makeMesh('flask_leather_belt', beltGeo, matLeather)));
        beltGeo.dispose();

        const beltMidY = (beltY0 + beltY1) * 0.5;
        const rBeltMid = evalBodyR(beltMidY) + 0.013 * S;
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.016 * S, 0.004 * S, 2, 2.4));
        const buckle = makeMesh('flask_belt_buckle', buckleGeo, matBrass);
        buckle.position.set(0, beltMidY, rBeltMid);
        animGroup.add(markNamedPart(buckle));
        buckleGeo.dispose();

        const bucklePinGeo = makeRoundedBox(0.008 * S, 0.034 * S, 0.010 * S, 0.002 * S, 1, 2.2);
        const bucklePin = makeMesh('flask_belt_pin', bucklePinGeo, matBrass);
        bucklePin.position.set(0, beltMidY, rBeltMid + 0.007 * S);
        animGroup.add(bucklePin);
        bucklePinGeo.dispose();

        // Asymmetric Hero Accent: Side Brass Belt Carry Ring on +X
        const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.030 * S, 0.022 * S, 0.004 * S, 2, 2.3));
        const ringMount = makeMesh('flask_side_ring_mount', ringMountGeo, matBrass);
        ringMount.position.set(rBeltMid + 0.004 * S, beltMidY, 0);
        animGroup.add(ringMount);
        ringMountGeo.dispose();

        const ringPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([0, Math.sin(a) * L.rCarryRing, Math.cos(a) * L.rCarryRing]);
        }
        const carryRingGeo = makeTaperedTube(ringPts, 0.0055 * S, 14, 6, { closed: true });
        const carryRing = makeMesh('flask_side_carry_ring', carryRingGeo, matBrass);
        carryRing.position.set(rBeltMid + 0.016 * S, beltMidY - 0.012 * S, 0);
        carryRing.rotation.z = -0.28;
        animGroup.add(markNamedPart(carryRing));
        carryRingGeo.dispose();

        // 4 Curved External Brass Cage Ribs (45° + 90°k, strictly outside belt & glass)
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.022 * S + (k / 8) * (L.bodyH + 0.004 * S);
                const r = evalOuterR(y) + 0.015 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();
        }

        // Graduated Brass Refill Gauge Bar (+22° front-left, clear of ribs & buckle)
        const gaugeAng = 0.40;
        const gSin = Math.sin(gaugeAng), gCos = Math.cos(gaugeAng);
        const gaugePts = [];
        for (let k = 0; k <= 6; k++) {
            const y = L.bodyH * 0.14 + (k / 6) * (L.bodyH * 0.72);
            const r = evalOuterR(y) + 0.015 * S;
            gaugePts.push([gSin * r, y, gCos * r]);
        }
        const gaugeBarGeo = makeTaperedTube(gaugePts, 0.0048 * S, 10, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('flask_refill_gauge_bar', gaugeBarGeo, matBrass)));
        gaugeBarGeo.dispose();

        const tickGeo = makeRoundedBox(0.018 * S, 0.0045 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
        for (let t = 1; t <= 4; t++) {
            const yTick = L.bodyH * (0.18 + t * 0.16);
            const rTick = evalOuterR(yTick) + 0.017 * S;
            const tick = makeMesh(`flask_gauge_tick_${t}`, tickGeo, matBrass);
            tick.position.set(gSin * rTick, yTick, gCos * rTick);
            tick.rotation.y = gaugeAng;
            animGroup.add(tick);
        }
        tickGeo.dispose();

        // Hanging Apothecary Refill Tag (-22° front-right, strictly outside max vertical span radius)
        const tagAng = -0.40;
        const tSin = Math.sin(tagAng), tCos = Math.cos(tagAng);
        const tagCenterY = L.bodyH * 0.68;
        let maxSpanR = 0;
        for (let s = 0; s <= 6; s++) {
            const sy = (tagCenterY - L.tagH * 0.5) + (s / 6) * L.tagH;
            maxSpanR = Math.max(maxSpanR, evalOuterR(sy));
        }
        const rTag = maxSpanR + 0.016 * S;

        const cordPts = [
            [tSin * (L.rNeck * 1.24), L.bodyH + 0.032 * S, tCos * (L.rNeck * 1.24)],
            [tSin * (rTag * 0.92), L.bodyH * 0.90, tCos * (rTag * 0.92)],
            [tSin * rTag, tagCenterY + L.tagH * 0.44, tCos * rTag]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagGroup = makeGroup('flask_tag_group');
        tagGroup.position.set(tSin * rTag, tagCenterY, tCos * rTag);
        tagGroup.rotation.y = tagAng;
        animGroup.add(tagGroup);

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.0025 * S, 2, 2.3);
        const tagMesh = makeMesh('flask_apothecary_tag', tagGeo, matParchment);
        tagGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.84], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: tagGroup
        });

        const waxGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0], [0.014 * S, 0.005 * S], [0.009 * S, 0.007 * S], [0, 0.006 * S]
        ], 10);
        const waxSeal = makeMesh('flask_wax_seal', waxGeo, matWax);
        waxSeal.rotation.x = Math.PI * 0.5;
        waxSeal.position.set(L.tagW * 0.28, L.tagH * 0.34, L.tagD * 0.5 + 0.001 * S);
        tagGroup.add(markNamedPart(waxSeal));
        waxGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_potion_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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