// Asset: blood_chalice_goblet | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Gothic Blood Chalice Goblet — Vinyl Chibi Loot Pickup (#6 · handheld_showcase)
// Opaque glossy crimson elixir, fluted stem with ruby knop, carved back crest, optional bat-wing handles & orbiting blood-rune halo.

export const meta = {
    id: 'blood_chalice_goblet',
    name: 'Blood Chalice Goblet',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'ritual_relic'],
    sceneTags: ['chalice', 'goblet', 'blood', 'gothic', 'vampire', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.80, min: 0.45, max: 0.95, step: 0.05 },
        hasBatHandles: { type: 'boolean', group: 'structure', default: true },
        hasCrownRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Reliquary',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.80, hasBatHandles: true, hasCrownRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Initiate Cup',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.50, hasBatHandles: false, hasCrownRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Blood Grail',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.95, hasBatHandles: true, hasCrownRing: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Ritual Midnight Glow',
            values: { rarity: 'epic', accentColor: '#FF2A55', fillRatio: 0.85, hasBatHandles: true, hasCrownRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Handleless Ritual Chalice',
            values: { rarity: 'legendary', accentColor: '#B538FF', fillRatio: 0.70, hasBatHandles: false, hasCrownRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['gothic_candelabra_stand', 'vampire_signet_ring', 'crimson_elixir_vial', 'obsidian_ritual_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.95, 0.80);
    const hasBatHandles = options.hasBatHandles !== undefined ? Boolean(options.hasBatHandles) : true;
    const hasCrownRing = options.hasCrownRing !== undefined ? Boolean(options.hasCrownRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasBatHandles, hasCrownRing, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: {
            body: '#8B94A3',
            trim: '#C9A45C',
            leather: '#5E2A3A',
            liquid: '#C81D38',
            bone: '#E4DAC8'
        },
        epic: {
            body: '#484D59',
            trim: '#D8A54B',
            leather: '#542030',
            liquid: '#B8142C',
            bone: '#E2D6C3'
        },
        legendary: {
            body: '#343844',
            trim: '#E8BC52',
            leather: '#4A1828',
            liquid: '#D9163C',
            bone: '#EAE0CE'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const bloodHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({
        S,
        rFoot: 0.118 * S,
        footH: 0.068 * S,
        rStem: 0.027 * S,
        stemBotY: 0.060 * S,
        stemTopY: 0.214 * S,
        knopY: 0.138 * S,
        rKnop: 0.050 * S,
        cupBotY: 0.204 * S,
        cupTopY: 0.396 * S,
        cupH: 0.192 * S,
        rCupBase: 0.056 * S,
        rCupBelly: 0.116 * S,
        rCupRim: 0.132 * S,
        wallThick: 0.015 * S,
        rRingInner: 0.168 * S,
        rRingTube: 0.008 * S,
        coreY: 0.456 * S,
        ringY: 0.416 * S
    });

    const matBody = makeMat('mat_chalice_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_chalice_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        weathering: 'subtle'
    });
    const matHalo = makeMat('mat_chalice_halo', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matLeather = makeMat('mat_chalice_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matBone = makeMat('mat_chalice_bone', 'stone_mineral', {
        color: pal.bone,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'horn_bone'
    });
    const matBlood = makeMat('mat_chalice_blood', 'emissive_core', {
        color: bloodHex,
        roughness: 0.10,
        metalness: 0.08,
        transparent: false,
        depthWrite: true,
        emissive: bloodHex,
        emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: bloodHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: bloodHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matGem = makeMat('mat_chalice_gem', 'glass_clear', {
        color: bloodHex,
        roughness: 0.08,
        metalness: 0.22,
        transparent: false,
        depthWrite: true,
        emissive: bloodHex,
        emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: bloodHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: bloodHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_chalice_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        const bgGrad = ctx.createRadialGradient(cx, cy * 0.85, r * 0.12, cx, cy, r);
        bgGrad.addColorStop(0, '#3D1522');
        bgGrad.addColorStop(1, '#1A0B12');
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.89, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#C9953B';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#E01E42';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.bezierCurveTo(cx + r * 0.36, cy - r * 0.04, cx + r * 0.34, cy + r * 0.46, cx, cy + r * 0.48);
        ctx.bezierCurveTo(cx - r * 0.34, cy + r * 0.46, cx - r * 0.36, cy - r * 0.04, cx, cy - r * 0.52);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FF7A95';
        ctx.beginPath();
        ctx.ellipse(cx - r * 0.11, cy + r * 0.05, r * 0.07, r * 0.16, -0.25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F2D078';
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82, w * 0.025, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.18,
        dayEmissive: '#380914',
        dayEmissiveIntensity: 0.12,
        nightEmissive: bloodHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const bHex = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_chalice_body) matByName.mat_chalice_body.color.set(p.body);
        if (matByName.mat_chalice_trim) matByName.mat_chalice_trim.color.set(p.trim);
        if (matByName.mat_chalice_halo) matByName.mat_chalice_halo.color.set(p.trim);
        if (matByName.mat_chalice_leather) matByName.mat_chalice_leather.color.set(p.leather);
        if (matByName.mat_chalice_bone) matByName.mat_chalice_bone.color.set(p.bone);
        if (matByName.mat_chalice_blood) {
            matByName.mat_chalice_blood.color.set(bHex);
            setDayEmissive(matByName.mat_chalice_blood, bHex, 0.28);
            setNightEmissive(matByName.mat_chalice_blood, bHex, 1.35);
        }
        if (matByName.mat_chalice_gem) {
            matByName.mat_chalice_gem.color.set(bHex);
            setDayEmissive(matByName.mat_chalice_gem, bHex, 0.18);
            setNightEmissive(matByName.mat_chalice_gem, bHex, 0.95);
        }
        if (matByName.mat_chalice_crest_decal) {
            setNightEmissive(matByName.mat_chalice_crest_decal, bHex, 0.45);
        }
    });

    const evalCupOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.cupBotY) / L.cupH));
        if (u < 0.55) {
            const t = u / 0.55;
            return L.rCupBase + (L.rCupBelly - L.rCupBase) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.55) / 0.45;
        return L.rCupBelly + (L.rCupRim - L.rCupBelly) * (t * t * 0.72 + t * 0.28);
    };

    const evalCupInnerR = (y) => Math.max(0.018 * S, evalCupOuterR(y) - L.wallThick);

    // 1. Stepped Gothic Pedestal Foot & Velvet Band
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot, 0.012 * S],
        [L.rFoot * 0.92, 0.016 * S],
        [L.rFoot * 0.92, 0.028 * S],
        [L.rFoot * 0.80, 0.036 * S],
        [L.rFoot * 0.56, 0.052 * S],
        [L.rStem * 1.35, L.footH],
        [0, L.footH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('chalice_foot_base', footGeo, matBody)));
    footGeo.dispose();

    const footVelvetGeo = makeLatheProfile([
        [L.rFoot * 0.90, 0.014 * S],
        [L.rFoot * 0.96, 0.015 * S],
        [L.rFoot * 0.96, 0.027 * S],
        [L.rFoot * 0.90, 0.028 * S]
    ], 18);
    animGroup.add(makeMesh('chalice_foot_velvet', footVelvetGeo, matLeather));
    footVelvetGeo.dispose();

    const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.008 * S],
        [L.rStem * 1.62, L.footH - 0.005 * S],
        [L.rStem * 1.72, L.footH + 0.004 * S],
        [L.rStem * 1.48, L.footH + 0.014 * S],
        [0, L.footH + 0.014 * S]
    ], 16));
    animGroup.add(makeMesh('chalice_foot_collar', footCollarGeo, matTrim));
    footCollarGeo.dispose();

    const footClawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.032 * S, 0.006 * S, 2, 2.3));
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const claw = makeMesh(`chalice_foot_claw_${i + 1}`, footClawGeo, matTrim);
        claw.position.set(Math.sin(ang) * (L.rFoot * 0.94), 0.013 * S, Math.cos(ang) * (L.rFoot * 0.94));
        claw.rotation.y = ang;
        animGroup.add(claw);
    }
    footClawGeo.dispose();

    // 2. Fluted Stem, Leather Grips & Ruby-Inlaid Central Knop
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemBotY],
        [L.rStem * 1.24, L.stemBotY],
        [L.rStem, L.knopY - 0.034 * S],
        [L.rStem * 1.18, L.knopY],
        [L.rStem, L.knopY + 0.034 * S],
        [L.rStem * 1.55, L.stemTopY],
        [0, L.stemTopY]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('chalice_stem_shaft', stemGeo, matBody)));
    stemGeo.dispose();

    const gripBotGeo = makeLatheProfile([
        [L.rStem * 0.92, L.footH + 0.012 * S],
        [L.rStem * 1.16, L.footH + 0.016 * S],
        [L.rStem * 1.14, L.knopY - 0.034 * S],
        [L.rStem * 0.92, L.knopY - 0.030 * S]
    ], 14);
    animGroup.add(makeMesh('chalice_stem_grip_lower', gripBotGeo, matLeather));
    gripBotGeo.dispose();

    const gripTopGeo = makeLatheProfile([
        [L.rStem * 0.92, L.knopY + 0.030 * S],
        [L.rStem * 1.14, L.knopY + 0.034 * S],
        [L.rStem * 1.22, L.cupBotY - 0.008 * S],
        [L.rStem * 0.92, L.cupBotY - 0.004 * S]
    ], 14);
    animGroup.add(makeMesh('chalice_stem_grip_upper', gripTopGeo, matLeather));
    gripTopGeo.dispose();

    const knopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.knopY - 0.032 * S],
        [L.rStem * 1.32, L.knopY - 0.030 * S],
        [L.rKnop, L.knopY - 0.010 * S],
        [L.rKnop * 1.04, L.knopY],
        [L.rKnop, L.knopY + 0.010 * S],
        [L.rStem * 1.32, L.knopY + 0.030 * S],
        [0, L.knopY + 0.032 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('chalice_stem_knop', knopGeo, matBody)));
    knopGeo.dispose();

    for (const [tag, ry] of [['bot', L.knopY - 0.031 * S], ['top', L.knopY + 0.031 * S]]) {
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStem * 1.05, ry - 0.006 * S],
            [L.rStem * 1.56, ry - 0.004 * S],
            [L.rStem * 1.56, ry + 0.004 * S],
            [L.rStem * 1.05, ry + 0.006 * S]
        ], 14));
        animGroup.add(makeMesh(`chalice_knop_ring_${tag}`, ringGeo, matTrim));
        ringGeo.dispose();
    }

    const knopGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const knopBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.012 * S, 0.005 * S, 1, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const bezel = makeMesh(`chalice_knop_bezel_${i + 1}`, knopBezelGeo, matTrim);
        bezel.position.set(sx * (L.rKnop * 0.96), L.knopY, cz * (L.rKnop * 0.96));
        bezel.rotation.y = ang;
        animGroup.add(bezel);

        const gem = makeMesh(`chalice_knop_gem_${i + 1}`, knopGemGeo, matGem);
        gem.position.set(sx * (L.rKnop + 0.005 * S), L.knopY, cz * (L.rKnop + 0.005 * S));
        gem.rotation.y = ang;
        animGroup.add(gem);
    }
    knopGemGeo.dispose();
    knopBezelGeo.dispose();

    // 3. Hollow Watertight Chalice Bowl, Gilded Rim & Calyx Claw Ribs
    const bowlPts = [[0, L.cupBotY]];
    const bowlSteps = 10;
    for (let k = 0; k <= bowlSteps; k++) {
        const y = L.cupBotY + (k / bowlSteps) * L.cupH;
        bowlPts.push([evalCupOuterR(y), y]);
    }
    bowlPts.push([L.rCupRim, L.cupTopY + 0.004 * S]);
    bowlPts.push([L.rCupRim - L.wallThick * 0.65, L.cupTopY + 0.004 * S]);
    for (let k = bowlSteps; k >= 1; k--) {
        const y = L.cupBotY + 0.024 * S + (k / bowlSteps) * (L.cupH - 0.024 * S);
        bowlPts.push([evalCupInnerR(y), y]);
    }
    bowlPts.push([0, L.cupBotY + 0.024 * S]);
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPts, 24));
    const bowlMesh = markNamedPart(makeMesh('chalice_cup_bowl', bowlGeo, matBody));
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupRim - 0.006 * S, L.cupTopY - 0.024 * S],
        [L.rCupRim + 0.006 * S, L.cupTopY - 0.020 * S],
        [L.rCupRim + 0.008 * S, L.cupTopY + 0.002 * S],
        [L.rCupRim - L.wallThick * 0.45, L.cupTopY + 0.006 * S],
        [L.rCupRim - L.wallThick * 0.72, L.cupTopY - 0.002 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('chalice_cup_rim', rimBandGeo, matTrim)));
    rimBandGeo.dispose();

    const calyxCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cupBotY - 0.010 * S],
        [L.rCupBase * 1.12, L.cupBotY - 0.004 * S],
        [L.rCupBase * 1.16, L.cupBotY + 0.012 * S],
        [L.rCupBase * 0.92, L.cupBotY + 0.018 * S],
        [0, L.cupBotY + 0.016 * S]
    ], 18));
    animGroup.add(makeMesh('chalice_cup_calyx', calyxCollarGeo, matTrim));
    calyxCollarGeo.dispose();

    const rimStudGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const stud = makeMesh(`chalice_rim_stud_${i + 1}`, rimStudGeo, matTrim);
        stud.position.set(Math.sin(ang) * (L.rCupRim + 0.007 * S), L.cupTopY - 0.009 * S, Math.cos(ang) * (L.rCupRim + 0.007 * S));
        animGroup.add(stud);
    }
    rimStudGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const y = L.cupBotY + 0.004 * S + u * (L.cupH * 0.74);
            const r = evalCupOuterR(y) + 0.005 * S;
            ribPts.push([sx * r, y, cz * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.011 * S, 0.009 * S, 0.005 * S], 10, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`chalice_calyx_rib_${i + 1}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    // 4. Opaque Glossy Crimson Blood Elixir, Meniscus, Bubbles & Asymmetric Drip
    const liqTopY = L.cupBotY + 0.036 * S + (L.cupH - 0.056 * S) * fillRatio;
    const rLiqTop = evalCupInnerR(liqTopY) - 0.001 * S;
    const liqGeo = makeLatheProfile([
        [0, L.cupBotY + 0.028 * S],
        [evalCupInnerR(L.cupBotY + 0.036 * S) * 0.92, L.cupBotY + 0.034 * S],
        [evalCupInnerR((L.cupBotY + 0.034 * S + liqTopY) * 0.5) * 0.96, (L.cupBotY + 0.034 * S + liqTopY) * 0.5],
        [rLiqTop, liqTopY + 0.004 * S],
        [rLiqTop * 0.84, liqTopY],
        [0, liqTopY - 0.002 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('chalice_blood_liquid', liqGeo, matBlood, false)));
    liqGeo.dispose();

    const rippleGeo = makeLatheProfile([
        [rLiqTop * 0.42, liqTopY - 0.002 * S],
        [rLiqTop * 0.52, liqTopY + 0.004 * S],
        [rLiqTop * 0.62, liqTopY - 0.002 * S]
    ], 18);
    animGroup.add(makeMesh('chalice_blood_ripple', rippleGeo, matBlood, false));
    rippleGeo.dispose();

    const bubbleGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 17 });
    for (const [bi, bx, bz, bs] of [
        [1, 0.034, 0.026, 1.05],
        [2, -0.042, 0.018, 0.85],
        [3, 0.014, -0.046, 0.92],
        [4, -0.024, -0.032, 0.72],
        [5, 0.048, -0.012, 0.65]
    ]) {
        const bub = makeMesh(`chalice_blood_bubble_${bi}`, bubbleGeo, matBlood, false);
        bub.position.set(bx * S * (rLiqTop / (0.105 * S)), liqTopY + 0.001 * S, bz * S * (rLiqTop / (0.105 * S)));
        bub.scale.set(bs, bs * 0.72, bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    if (fillRatio >= 0.80) {
        const dripAng = 0.42;
        const dsx = Math.sin(dripAng);
        const dcz = Math.cos(dripAng);
        const dripPts = [];
        for (let k = 0; k <= 5; k++) {
            const u = k / 5;
            const y = L.cupTopY + 0.003 * S - u * (0.068 * S);
            const r = evalCupOuterR(Math.min(L.cupTopY, y)) + 0.007 * S;
            dripPts.push([dsx * r, y, dcz * r]);
        }
        const dripGeo = makeTaperedTube(dripPts, [0.009 * S, 0.006 * S, 0.011 * S], 10, 7, { profile: 'round' });
        animGroup.add(makeMesh('chalice_blood_drip', dripGeo, matBlood, false));
        dripGeo.dispose();
    }

    // 5. Front Gilded Crest Medallion (+Z) with 256px Decal & Back Carved Bone Relief (-Z)
    const medY = L.cupBotY + L.cupH * 0.50;
    const medR = evalCupOuterR(medY);
    const medCapDiam = 0.072 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [medCapDiam * 0.56, 0],
        [medCapDiam * 0.56, 0.012 * S],
        [medCapDiam * 0.50, 0.018 * S],
        [0, 0.018 * S]
    ], 18));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('chalice_front_medallion', medGeo, matTrim));
    medMesh.position.set(0, medY, medR - 0.005 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    const decalSize = medCapDiam * 0.84;
    mountSurfaceDecal('chalice_crest_decal', medMesh, matCrestDecal, [decalSize, decalSize], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const backShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.078 * S, 0.018 * S, 0.008 * S, 2, 2.4, 0.82));
    const backShield = markNamedPart(makeMesh('chalice_back_crest', backShieldGeo, matBone));
    backShield.position.set(0, medY, -(medR + 0.002 * S));
    backShield.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(backShield);
    backShieldGeo.dispose();

    const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const backGem = makeMesh('chalice_back_gem', backGemGeo, matGem);
    backGem.position.set(0, medY + 0.008 * S, -(medR + 0.014 * S));
    backGem.scale.set(0.85, 1.15, 0.65);
    animGroup.add(backGem);
    backGemGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const fangGeo = makeTaperedTube([
            [sgn * 0.018 * S, medY - 0.012 * S, -(medR + 0.007 * S)],
            [sgn * 0.014 * S, medY - 0.036 * S, -(medR + 0.011 * S)],
            [sgn * 0.009 * S, medY - 0.056 * S, -(medR + 0.005 * S)]
        ], [0.007 * S, 0.005 * S, 0.0015 * S], 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`chalice_back_fang_${side}`, fangGeo, matBone));
        fangGeo.dispose();
    }

    // 6. Optional Twin Sculpted Gothic Bat-Wing Handles (structure knob 1)
    if (hasBatHandles) {
        const wingPts2D = [
            [0, 0.042 * S],
            [0.052 * S, 0.072 * S],
            [0.088 * S, 0.050 * S],
            [0.068 * S, 0.018 * S],
            [0.078 * S, -0.016 * S],
            [0.046 * S, -0.022 * S],
            [0.042 * S, -0.058 * S],
            [0.014 * S, -0.046 * S],
            [0, -0.062 * S]
        ];
        const wingBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts2D, 0.012 * S, 0.003 * S, {
            axis: 'z',
            bevelSegments: 2,
            cornerRadius: 0.004 * S
        }));

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const topY = L.cupTopY - 0.024 * S;
            const botY = L.cupBotY + 0.026 * S;
            const rTop = evalCupOuterR(topY);
            const rBot = evalCupOuterR(botY);

            const archPts = [
                [sgn * (rTop - 0.012 * S), topY, 0],
                [sgn * (rTop + 0.058 * S), topY + 0.024 * S, 0],
                [sgn * (rTop + 0.084 * S), (topY + botY) * 0.54, 0],
                [sgn * (rBot + 0.054 * S), botY + 0.008 * S, 0],
                [sgn * (rBot - 0.012 * S), botY, 0]
            ];
            const archGeo = makeTaperedTube(archPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.011 * S], 14, 7, { profile: 'd_trim' });
            animGroup.add(markNamedPart(makeMesh(`chalice_handle_${side}`, archGeo, matTrim)));
            archGeo.dispose();

            const wingGeo = wingBaseGeo.clone();
            if (sgn < 0) wingGeo.rotateY(Math.PI);
            const wingMesh = makeMesh(`chalice_handle_wing_${side}`, wingGeo, matBody);
            wingMesh.position.set(sgn * (L.rCupBelly - 0.006 * S), (topY + botY) * 0.50, 0);
            animGroup.add(wingMesh);
            wingGeo.dispose();

            const spurGeo = makeTaperedTube([
                [sgn * (rTop + 0.054 * S), topY + 0.022 * S, 0],
                [sgn * (rTop + 0.072 * S), topY + 0.046 * S, 0],
                [sgn * (rTop + 0.058 * S), topY + 0.058 * S, 0]
            ], [0.008 * S, 0.005 * S, 0.002 * S], 8, 6, { profile: 'round' });
            animGroup.add(makeMesh(`chalice_handle_spur_${side}`, spurGeo, matTrim));
            spurGeo.dispose();
        }
        wingBaseGeo.dispose();
    }

    // 7. Optional Orbiting Blood-Rune Halo Ring & Levitating Blood Crystal Core (structure knob 2)
    if (hasCrownRing) {
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.1 }
        });
        const coreDropGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        const coreDrop = markNamedPart(makeMesh('chalice_blood_core', coreDropGeo, matBlood, false));
        coreDrop.scale.set(0.76, 1.38, 0.76);
        coreDrop.userData.allowFloat = true;
        corePivot.add(coreDrop);
        coreDropGeo.dispose();

        const coreCollarGeo = new THREE.TorusGeometry(0.036 * S, 0.004 * S, 6, 18);
        coreCollarGeo.rotateX(Math.PI * 0.5);
        const coreCollar = makeMesh('chalice_core_collar', coreCollarGeo, matHalo, false);
        coreCollar.rotation.z = 0.24;
        coreCollar.userData.allowFloat = true;
        corePivot.add(coreCollar);
        coreCollarGeo.dispose();

        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.10, 0, -0.08] });

        const haloGeo = new THREE.TorusGeometry(L.rRingInner + L.rRingTube, L.rRingTube, 8, 28);
        haloGeo.rotateX(Math.PI * 0.5);
        const haloMesh = markNamedPart(makeMesh('chalice_rune_halo', haloGeo, matHalo, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const haloGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const rOrb = L.rRingInner + L.rRingTube;
            const hGem = makeMesh(`chalice_halo_gem_${i + 1}`, haloGemGeo, matGem, false);
            hGem.position.set(Math.sin(ang) * rOrb, 0, Math.cos(ang) * rOrb);
            hGem.scale.set(0.85, 1.25, 0.85);
            hGem.userData.allowFloat = true;
            ringOffset.add(hGem);
        }
        haloGemGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cupBotY * 0.90, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chalice_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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