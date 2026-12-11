// Asset: spinel_tonic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Faceted spinel crystal tonic carafe with opaque glowing elixir, cork crown setting, optional filigree cage & apothecary tag.

export const meta = {
    id: 'spinel_tonic',
    name: 'Spinel Tonic',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['potion', 'tonic', 'spinel', 'crystal', 'flask', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.42, max: 0.88, step: 0.06 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.36, step: 0.02 },
        hasCrystalCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spinel Tonic',
            values: { rarity: 'epic', accentColor: '', fillRatio: 0.74, bodyHeight: 0.30, hasCrystalCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Rose Vial',
            values: { rarity: 'rare', accentColor: '', fillRatio: 0.48, bodyHeight: 0.24, hasCrystalCage: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Royal Spinel Decanter',
            values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, bodyHeight: 0.36, hasCrystalCage: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Crimson Brew',
            values: { rarity: 'epic', accentColor: '#FF2E7A', fillRatio: 0.78, bodyHeight: 0.30, hasCrystalCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Alchemist Draught',
            values: { rarity: 'legendary', accentColor: '#E0115F', fillRatio: 0.62, bodyHeight: 0.34, hasCrystalCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['amethyst_mana_draught', 'alchemist_mortar_set', 'gilded_apothecary_satchel', 'crystal_essence_shard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.88, 0.74);
    const bodyHeightRaw = clamp(options.bodyHeight, 0.24, 0.36, 0.30);
    const hasCrystalCage = options.hasCrystalCage !== undefined ? Boolean(options.hasCrystalCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight: bodyHeightRaw, hasCrystalCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { liquid: '#D63A6F', meniscus: '#FF85B3', metal: '#B8C4D0', wax: '#9E264E', cork: '#9C6B3F' },
        epic: { liquid: '#E0115F', meniscus: '#FF6B9D', metal: '#D4A24C', wax: '#A81C4A', cork: '#8E5E36' },
        legendary: { liquid: '#FF2A6D', meniscus: '#FFB3C6', metal: '#E6B84C', wax: '#8A1238', cork: '#7C4D2A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const menHex = resolveHex(accentColor, pal.meniscus);

    const bodyH = bodyHeightRaw * S;
    const neckH = 0.098 * S;
    const corkTopY = bodyH + neckH + 0.056 * S;

    const L = strictLayout({
        S,
        rBelly: 0.142 * S,
        bodyH,
        neckH,
        rNeck: 0.044 * S,
        corkTopY,
        coreY: corkTopY + 0.044 * S,
        rGem: 0.030 * S,
        rSeal: 0.022 * S,
        tagW: 0.056 * S,
        tagH: 0.072 * S,
        tagD: 0.009 * S
    });

    const matGlass = makeMat('mat_tonic_glass', 'glass_clear', {
        color: '#E6F4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_tonic_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.34,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.34,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_tonic_meniscus', 'emissive_core', {
        color: menHex, roughness: 0.12, metalness: 0.08,
        emissive: menHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: menHex, dayEmissiveIntensity: 0.48,
        nightEmissive: menHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_tonic_crystal', 'emissive_core', {
        color: liqHex, roughness: 0.10, metalness: 0.18,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.60 : 0.42,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.42,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCork = makeMat('mat_tonic_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matMetal = makeMat('mat_tonic_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matLeather = makeMat('mat_tonic_leather', 'cloth_accent', {
        color: '#5A3A22', roughness: 0.70, metalness: 0.02, microKind: 'leather'
    });
    const matParchment = makeMat('mat_tonic_parchment', 'cloth_accent', {
        color: '#F3E5C8', roughness: 0.78, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_tonic_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.44, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_tonic_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7EBD2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5430';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#C9973E';
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#D91656';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.70, h * 0.44);
        ctx.lineTo(w * 0.5, h * 0.68);
        ctx.lineTo(w * 0.30, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FF85B3';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.5, h * 0.68);
        ctx.lineTo(w * 0.30, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#4A2B18';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPINEL', w * 0.5, h * 0.80, w - 48);
    }, { width: 256, height: 320, roughness: 0.76, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.liquid);
        const m = rHex(applied.accentColor, p.meniscus);
        if (matByName.mat_tonic_metal) matByName.mat_tonic_metal.color.set(p.metal);
        if (matByName.mat_tonic_cork) matByName.mat_tonic_cork.color.set(p.cork);
        if (matByName.mat_tonic_wax) matByName.mat_tonic_wax.color.set(p.wax);
        if (matByName.mat_tonic_liquid) {
            matByName.mat_tonic_liquid.color.set(g);
            setDayEmissive(matByName.mat_tonic_liquid, g, 0.34);
            setNightEmissive(matByName.mat_tonic_liquid, g, 1.35);
        }
        if (matByName.mat_tonic_meniscus) {
            matByName.mat_tonic_meniscus.color.set(m);
            setDayEmissive(matByName.mat_tonic_meniscus, m, 0.48);
            setNightEmissive(matByName.mat_tonic_meniscus, m, 1.55);
        }
        if (matByName.mat_tonic_crystal) {
            matByName.mat_tonic_crystal.color.set(g);
            setDayEmissive(matByName.mat_tonic_crystal, g, 0.42);
            setNightEmissive(matByName.mat_tonic_crystal, g, 1.60);
        }
    });

    const evalOuterR = (y) => {
        const u = clamp(y / L.bodyH, 0, 1, 0);
        if (u <= 0.08) return L.rBelly * (0.64 + (u / 0.08) * 0.16);
        if (u <= 0.44) {
            const t = (u - 0.08) / 0.36;
            return L.rBelly * (0.80 + 0.20 * Math.sin(t * Math.PI * 0.5));
        }
        const t = (u - 0.44) / 0.56;
        const s = t * t * (3 - 2 * t);
        return L.rBelly * (1 - s) + L.rNeck * s;
    };

    const glassPts = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const y = (i / 10) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck * 0.98, L.bodyH + L.neckH * 0.72],
        [L.rNeck * 1.28, L.bodyH + L.neckH * 0.94],
        [L.rNeck * 1.22, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH]
    );
    const glassGeo = makeLatheProfile(glassPts, 18);
    animGroup.add(markNamedPart(makeMesh('flask_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const liqBotY = 0.016 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.032 * S) * fillRatio;
    const liqPts = [[0, liqBotY]];
    for (let i = 0; i <= 8; i++) {
        const y = liqBotY + (i / 8) * (liqTopY - liqBotY);
        liqPts.push([evalOuterR(y) * 0.87, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 16);
    animGroup.add(markNamedPart(makeMesh('flask_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMen = evalOuterR(liqTopY) * 0.86;
    const menGeo = makeLatheProfile([
        [0, liqTopY - 0.002 * S], [rMen * 0.82, liqTopY - 0.001 * S],
        [rMen, liqTopY + 0.005 * S], [rMen * 0.92, liqTopY + 0.007 * S],
        [0, liqTopY + 0.002 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('flask_liquid_meniscus', menGeo, matMeniscus, false)));
    menGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const bubbleSpecs = [
        [1, 0.28, 0.006, 0.22, 1.0],
        [2, -0.32, 0.014, -0.18, 0.82],
        [3, 0.10, 0.022, -0.30, 0.72],
        [4, -0.14, 0.008, 0.30, 0.90],
        [5, 0.02, 0.032, 0.06, 0.62]
    ];
    for (const [bi, fx, dy, fz, bs] of bubbleSpecs) {
        const by = Math.min(L.bodyH - 0.018 * S, liqTopY + dy * S);
        const rMax = Math.max(0.012 * S, evalOuterR(by) * 0.65);
        const bub = makeMesh(`flask_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(fx * rMax, by, fz * rMax);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.78, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.86, L.bodyH + L.neckH * 0.96],
        [L.rNeck * 1.08, L.corkTopY - 0.004 * S],
        [L.rNeck * 0.94, L.corkTopY],
        [0, L.corkTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.006 * S],
        [L.rNeck * 1.30, L.bodyH + 0.012 * S],
        [L.rNeck * 1.32, L.bodyH + 0.042 * S],
        [L.rNeck * 0.96, L.bodyH + 0.048 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const leatherWrapGeo = wrapRibbonOnSurface(L.rNeck * 1.02, L.bodyH + 0.044 * S, L.bodyH + L.neckH * 0.80, {
        turns: 2.25, samples: 28, thickness: 0.007 * S, width: 0.013 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('flask_leather_wrap', leatherWrapGeo, matLeather)));
    leatherWrapGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.86, L.bodyH + L.neckH - 0.012 * S],
        [L.rNeck * 1.34, L.bodyH + L.neckH - 0.006 * S],
        [L.rNeck * 1.34, L.bodyH + L.neckH + 0.008 * S],
        [L.rNeck * 0.86, L.bodyH + L.neckH + 0.008 * S]
    ], 16));
    animGroup.add(makeMesh('flask_lip_rim', lipGeo, matMetal));
    lipGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const stud = makeMesh(`flask_collar_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(a) * L.rNeck * 1.30, L.bodyH + 0.027 * S, Math.sin(a) * L.rNeck * 1.30);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const rearLoopPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const a = -Math.PI * 0.55 + t * Math.PI * 1.10;
        rearLoopPts.push([Math.sin(a) * 0.022 * S, L.bodyH + 0.027 * S + Math.cos(a) * 0.014 * S, -L.rNeck * 1.24 - Math.cos(a) * 0.016 * S]);
    }
    const rearLoopGeo = makeTaperedTube(rearLoopPts, 0.0055 * S, 12, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('flask_rear_belt_loop', rearLoopGeo, matMetal)));
    rearLoopGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.corkTopY - 0.008 * S],
        [L.rNeck * 0.78, L.corkTopY - 0.008 * S],
        [L.rNeck * 0.86, L.corkTopY + 0.010 * S],
        [L.rNeck * 0.62, L.corkTopY + 0.018 * S],
        [0, L.corkTopY + 0.014 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('flask_crown_bezel', bezelGeo, matMetal)));
    bezelGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const pPts = [
            [c * L.rNeck * 0.64, L.corkTopY + 0.008 * S, s * L.rNeck * 0.64],
            [c * (L.rGem * 0.94), L.coreY - 0.004 * S, s * (L.rGem * 0.94)],
            [c * (L.rGem * 0.72), L.coreY + L.rGem * 0.42, s * (L.rGem * 0.72)]
        ];
        const prongGeo = makeTaperedTube(pPts, [0.006 * S, 0.005 * S, 0.003 * S], 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`flask_crown_prong_${i + 1}`, prongGeo, matMetal));
        prongGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.8 }
    });
    const rawGem = new THREE.OctahedronGeometry(L.rGem, 0);
    rawGem.scale(0.88, 1.24, 0.88);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGem), 0.14);
    corePivot.add(markNamedPart(makeMesh('spinel_core_gem', gemGeo, matCrystal, false)));
    gemGeo.dispose();

    const sealY = L.bodyH + 0.027 * S;
    const sealGeo = makeLatheProfile([
        [0, 0], [L.rSeal, 0], [L.rSeal * 0.92, 0.008 * S],
        [L.rSeal * 0.65, 0.011 * S], [0, 0.011 * S]
    ], 12);
    sealGeo.rotateX(Math.PI * 0.5);
    const sealMesh = markNamedPart(makeMesh('flask_wax_seal', sealGeo, matWax));
    sealMesh.position.set(0, sealY, L.rNeck * 1.26);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    if (hasCrystalCage) {
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBelly * 0.72, 0], [L.rBelly * 0.76, 0.022 * S],
            [L.rBelly * 0.64, 0.024 * S], [0, 0.010 * S]
        ], 18));
        animGroup.add(markNamedPart(makeMesh('flask_base_ring', footGeo, matMetal)));
        footGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.016 * S + (k / 8) * (L.bodyH + 0.004 * S);
                const r = evalOuterR(y) + 0.009 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.0065 * S, 0.0075 * S], 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();

            const clawAng = i * Math.PI * 0.5;
            const cc = Math.cos(clawAng), cs = Math.sin(clawAng);
            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.014 * S + (k / 4) * (L.bodyH * 0.28);
                const r = evalOuterR(y) + 0.008 * S;
                clawPts.push([cc * r, y, cs * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.009 * S, 0.006 * S, 0.003 * S], 8, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`flask_base_claw_${i + 1}`, clawGeo, matMetal));
            clawGeo.dispose();
        }

        const tagCenterY = L.bodyH * 0.52;
        let maxTagR = 0;
        for (let k = 0; k <= 6; k++) {
            const sampleY = tagCenterY - L.tagH * 0.5 + (k / 6) * L.tagH;
            maxTagR = Math.max(maxTagR, evalOuterR(sampleY));
        }
        const tagZ = maxTagR + 0.010 * S + L.tagD * 0.5;

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('flask_tag_board', tagGeo, matParchment));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.88, L.tagH * 0.88], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const cordPts = [
            [0, sealY - 0.004 * S, L.rNeck * 1.30],
            [0, (sealY + tagCenterY + L.tagH * 0.45) * 0.5, Math.max(evalOuterR((sealY + tagCenterY) * 0.5) + 0.014 * S, tagZ)],
            [0, tagCenterY + L.tagH * 0.42, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('flask_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const rawFrontGem = new THREE.OctahedronGeometry(0.012 * S, 0);
        rawFrontGem.scale(0.85, 1.20, 0.60);
        const frontGemGeo = bakeConvexEdgeHighlight(makeFaceted(rawFrontGem), 0.14);
        const frontGem = makeMesh('flask_front_gem', frontGemGeo, matCrystal, false);
        frontGem.position.set(0, sealY, L.rNeck * 1.26 + 0.012 * S);
        animGroup.add(frontGem);
        frontGemGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_spinel_tonic', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}