// Asset: sealed_spirit_ashes_urn | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'sealed_spirit_ashes_urn',
    name: 'Sealed Spirit Ashes Urn',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic'],
    sceneTags: ['urn', 'spirit_ashes', 'relic', 'loot', 'pickup', 'dungeon', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        urnHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasSealCage: { type: 'boolean', group: 'structure', default: true },
        hasSpiritHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sealed Spirit Urn',
            values: { rarity: 'epic', accentColor: '', urnHeight: 1.0, hasSealCage: true, hasSpiritHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Simple Ash Jar',
            values: { rarity: 'rare', accentColor: '', urnHeight: 0.85, hasSealCage: false, hasSpiritHalo: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Urn',
            values: { rarity: 'legendary', accentColor: '', urnHeight: 1.20, hasSealCage: true, hasSpiritHalo: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Awakened Night Embers',
            values: { rarity: 'epic', accentColor: '#00E5FF', urnHeight: 1.05, hasSealCage: true, hasSpiritHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bound Crimson Reliquary',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', urnHeight: 0.95, hasSealCage: true, hasSpiritHalo: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_arcane_vortex_rune', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        wrapRibbonOnSurface, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const urnHeight = clamp(options.urnHeight, 0.85, 1.20, 1.0);
    const hasSealCage = options.hasSealCage !== undefined ? Boolean(options.hasSealCage) : true;
    const hasSpiritHalo = options.hasSpiritHalo !== undefined ? Boolean(options.hasSpiritHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, urnHeight, hasSealCage, hasSpiritHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { ceramic: '#3E5A68', plinth: '#3B424D', metal: '#A5B1BE', cord: '#6C3947', wax: '#9E3245', spirit: '#38BDF8', paper: '#D8CCB4' },
        epic: { ceramic: '#3D3452', plinth: '#363B46', metal: '#D4A24C', cord: '#7D2E3B', wax: '#B82B3E', spirit: '#52E5D4', paper: '#E2D3B5' },
        legendary: { ceramic: '#DDD4C3', plinth: '#423C38', metal: '#E6B84C', cord: '#8A2838', wax: '#C92A3E', spirit: '#FFB547', paper: '#F0E4CA' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const spiritHex = resolveHex(accentColor, pal.spirit);

    const footH = 0.048 * S;
    const bodyH = 0.295 * S * urnHeight;
    const neckH = 0.064 * S;
    const lidH = 0.082 * S;
    const bodyTopY = footH + bodyH;
    const neckTopY = bodyTopY + neckH;
    const rBelly = 0.155 * S;

    const L = strictLayout({
        S,
        rFoot: 0.106 * S,
        footH,
        rBelly,
        rShoulder: 0.130 * S,
        rNeck: 0.068 * S,
        bodyH,
        neckH,
        lidH,
        bodyTopY,
        neckTopY,
        rHalo: rBelly + 0.054 * S,
        rHandleRing: 0.030 * S,
        rStud: 0.0085 * S,
        rEmber: 0.015 * S,
        hasSealCage,
        hasSpiritHalo,
        nightMode
    });

    const matCeramic = makeMat('mat_urn_ceramic', 'primary_surface', {
        color: pal.ceramic,
        roughness: 0.42,
        metalness: 0.06,
        aoMode: 'cool',
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matPlinth = makeMat('mat_urn_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.02,
        aoMode: 'cool',
        microKind: 'stone'
    });
    const matMetal = makeMat('mat_urn_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCord = makeMat('mat_urn_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.82,
        metalness: 0.0,
        aoMode: 'warm',
        microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_urn_paper', 'cloth_accent', {
        color: pal.paper,
        roughness: 0.78,
        metalness: 0.0,
        aoMode: 'warm',
        microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_urn_wax', 'secondary_trim', {
        color: pal.wax,
        roughness: 0.22,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matSpirit = makeMat('mat_urn_spirit', 'emissive_core', {
        color: spiritHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: spiritHex,
        emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: spiritHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: spiritHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_urn_medallion_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#5E1B28';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2CA74';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#7CECE0';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.36, cy);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.lineTo(cx - r * 0.36, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#F2CA74';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    const matTalismanDecal = makeCanvasDecal('mat_urn_talisman_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.09;
        ctx.strokeStyle = '#7A2332';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = '#B8873B';
        ctx.lineWidth = w * 0.02;
        ctx.strokeRect(pad * 1.6, pad * 1.6, w - pad * 3.2, h - pad * 3.2);
        ctx.strokeStyle = '#2B2238';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.moveTo(w * 0.32, h * 0.36);
        ctx.lineTo(w * 0.68, h * 0.36);
        ctx.moveTo(w * 0.36, h * 0.52);
        ctx.lineTo(w * 0.64, h * 0.52);
        ctx.stroke();
        ctx.fillStyle = '#7A2332';
        ctx.font = `bold ${Math.round(w * 0.15)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEAL', w * 0.5, h * 0.82, w * 0.62);
    }, { width: 256, height: 384, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.spirit);
        if (matByName.mat_urn_ceramic) matByName.mat_urn_ceramic.color.set(p.ceramic);
        if (matByName.mat_urn_plinth) matByName.mat_urn_plinth.color.set(p.plinth);
        if (matByName.mat_urn_metal) matByName.mat_urn_metal.color.set(p.metal);
        if (matByName.mat_urn_cord) matByName.mat_urn_cord.color.set(p.cord);
        if (matByName.mat_urn_wax) matByName.mat_urn_wax.color.set(p.wax);
        if (matByName.mat_urn_paper) matByName.mat_urn_paper.color.set(p.paper);
        if (matByName.mat_urn_spirit) {
            matByName.mat_urn_spirit.color.set(g);
            setDayEmissive(matByName.mat_urn_spirit, g, 0.45);
            setNightEmissive(matByName.mat_urn_spirit, g, 1.45);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.footH) / L.bodyH));
        if (u <= 0.58) {
            const t = u / 0.58;
            const s = Math.sin(t * Math.PI * 0.5);
            return L.rFoot * 0.84 + (L.rBelly - L.rFoot * 0.84) * Math.pow(s, 0.88);
        }
        const t = (u - 0.58) / 0.42;
        const c = 0.5 * (1 + Math.cos(t * Math.PI));
        return L.rNeck + (L.rBelly - L.rNeck) * Math.pow(c, 0.92);
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot, L.footH * 0.46],
        [L.rFoot * 0.92, L.footH * 0.58],
        [L.rFoot * 0.90, L.footH * 0.88],
        [L.rFoot * 0.84, L.footH],
        [0, L.footH]
    ], 18));
    const plinthMesh = markNamedPart(makeMesh('urn_base_plinth', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.82, L.footH - 0.005 * S],
        [L.rFoot * 0.96, L.footH],
        [L.rFoot * 0.96, L.footH + 0.018 * S],
        [L.rFoot * 0.86, L.footH + 0.024 * S]
    ], 18));
    animGroup.add(makeMesh('urn_foot_collar', footCollarGeo, matMetal));
    footCollarGeo.dispose();

    const bodyPairs = [[0, L.footH]];
    const bodySteps = 14;
    for (let i = 0; i <= bodySteps; i++) {
        const y = L.footH + (i / bodySteps) * L.bodyH;
        bodyPairs.push([evalOuterR(y), y]);
    }
    bodyPairs.push([0, L.bodyTopY]);
    const bodyGeo = makeLatheProfile(bodyPairs, 20);
    const bodyMesh = markNamedPart(makeMesh('urn_vessel_body', bodyGeo, matCeramic));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const bellyY = L.footH + L.bodyH * 0.56;
    const rBellyAt = evalOuterR(bellyY);
    const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBellyAt - 0.004 * S, bellyY - 0.018 * S],
        [rBellyAt + 0.008 * S, bellyY - 0.014 * S],
        [rBellyAt + 0.010 * S, bellyY],
        [rBellyAt + 0.008 * S, bellyY + 0.014 * S],
        [rBellyAt - 0.004 * S, bellyY + 0.018 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('urn_belly_band', bellyBandGeo, matMetal)));
    bellyBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const stud = makeMesh(`urn_belly_rivet_${i + 1}`, studGeo, matMetal);
        stud.position.set(Math.cos(ang) * (rBellyAt + 0.010 * S), bellyY, Math.sin(ang) * (rBellyAt + 0.010 * S));
        animGroup.add(stud);
    }
    studGeo.dispose();

    const neckGeo = makeLatheProfile([
        [0, L.bodyTopY - 0.008 * S],
        [L.rNeck * 1.02, L.bodyTopY - 0.008 * S],
        [L.rNeck * 0.94, L.bodyTopY + L.neckH * 0.45],
        [L.rNeck * 1.16, L.neckTopY],
        [0, L.neckTopY]
    ], 18);
    const neckMesh = markNamedPart(makeMesh('urn_neck_body', neckGeo, matCeramic));
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyTopY - 0.006 * S],
        [L.rNeck * 1.18, L.bodyTopY],
        [L.rNeck * 1.18, L.bodyTopY + 0.018 * S],
        [L.rNeck * 0.96, L.bodyTopY + 0.022 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('urn_neck_collar', neckCollarGeo, matMetal)));
    neckCollarGeo.dispose();

    const cordGeo = wrapRibbonOnSurface(
        () => L.rNeck * 0.98,
        L.bodyTopY + 0.018 * S,
        L.neckTopY - 0.014 * S,
        { turns: 2.5, samples: 28, thickness: 0.009 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'round' }
    );
    animGroup.add(markNamedPart(makeMesh('urn_neck_cord_wrap', cordGeo, matCord)));
    cordGeo.dispose();

    const lidSeamGeo = makeLatheProfile([
        [L.rNeck * 0.90, L.neckTopY - 0.006 * S],
        [L.rNeck * 1.12, L.neckTopY - 0.004 * S],
        [L.rNeck * 1.12, L.neckTopY + 0.010 * S],
        [L.rNeck * 0.90, L.neckTopY + 0.012 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('urn_lid_spirit_seam', lidSeamGeo, matSpirit, false)));
    lidSeamGeo.dispose();

    const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 1.04, L.neckTopY + 0.006 * S],
        [L.rNeck * 1.30, L.neckTopY + 0.010 * S],
        [L.rNeck * 1.28, L.neckTopY + 0.026 * S],
        [L.rNeck * 1.04, L.neckTopY + 0.028 * S]
    ], 18));
    animGroup.add(makeMesh('urn_lid_rim', lidRimGeo, matMetal));
    lidRimGeo.dispose();

    const lidGeo = makeLatheProfile([
        [0, L.neckTopY + 0.008 * S],
        [L.rNeck * 1.14, L.neckTopY + 0.018 * S],
        [L.rNeck * 0.98, L.neckTopY + L.lidH * 0.56],
        [L.rNeck * 0.52, L.neckTopY + L.lidH * 0.90],
        [L.rNeck * 0.36, L.neckTopY + L.lidH],
        [0, L.neckTopY + L.lidH]
    ], 18);
    const lidMesh = markNamedPart(makeMesh('urn_sealed_lid', lidGeo, matCeramic));
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const lidCapY = L.neckTopY + L.lidH;
    const crownBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, lidCapY - 0.006 * S],
        [L.rNeck * 0.48, lidCapY - 0.004 * S],
        [L.rNeck * 0.54, lidCapY + 0.012 * S],
        [L.rNeck * 0.34, lidCapY + 0.018 * S],
        [0, lidCapY + 0.018 * S]
    ], 14));
    animGroup.add(makeMesh('urn_crown_base', crownBaseGeo, matMetal));
    crownBaseGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const c = Math.cos(ang), s = Math.sin(ang);
        const prongGeo = makeTaperedTube([
            [c * 0.016 * S, lidCapY + 0.008 * S, s * 0.016 * S],
            [c * 0.032 * S, lidCapY + 0.028 * S, s * 0.032 * S],
            [c * 0.024 * S, lidCapY + 0.056 * S, s * 0.024 * S]
        ], [0.007 * S, 0.0055 * S, 0.003 * S], 8, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`urn_crown_prong_${i + 1}`, prongGeo, matMetal));
        prongGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, lidCapY + 0.044 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.9 }
    });
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0));
    coreGemGeo.scale(0.86, 1.32, 0.86);
    const coreGemMesh = markNamedPart(makeMesh('urn_spirit_core_gem', coreGemGeo, matSpirit, false));
    coreGemMesh.userData.allowFloat = true;
    corePivot.add(coreGemMesh);
    coreGemGeo.dispose();

    const waxKnotY = L.bodyTopY + L.neckH * 0.48;
    const waxDiscGeo = makeLatheProfile([
        [0, 0], [0.025 * S, 0], [0.028 * S, 0.006 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    waxDiscGeo.rotateX(Math.PI * 0.5);
    const waxMedallion = markNamedPart(makeMesh('urn_neck_wax_seal', waxDiscGeo, matWax));
    waxMedallion.position.set(0, waxKnotY, L.rNeck * 1.02);
    animGroup.add(waxMedallion);
    waxDiscGeo.dispose();

    mountSurfaceDecal('urn_neck_seal_decal', waxMedallion, matMedallionDecal, [0.038 * S, 0.038 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0035 * S
    });

    if (L.hasSealCage) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = L.footH + 0.010 * S + (k / 8) * (L.bodyH - 0.004 * S);
                const r = evalOuterR(y) + 0.009 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`urn_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();
        }

        const handleY = L.footH + L.bodyH * 0.72;
        const rHandleMount = evalOuterR(handleY);
        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.034 * S, 0.007 * S, 2, 2.3));
        const ringGeo = new THREE.TorusGeometry(L.rHandleRing, 0.0065 * S, 8, 16);
        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const lug = makeMesh(`urn_handle_lug_${tag}`, mountGeo, matMetal);
            lug.position.set(sgn * (rHandleMount - 0.002 * S), handleY, 0);
            animGroup.add(lug);

            const ring = makeMesh(`urn_handle_ring_${tag}`, ringGeo, matMetal);
            ring.rotation.y = Math.PI * 0.5;
            ring.rotation.z = sgn * 0.28;
            ring.position.set(sgn * (rHandleMount + 0.022 * S), handleY - L.rHandleRing * 0.85, 0);
            animGroup.add(ring);
        }
        mountGeo.dispose();
        ringGeo.dispose();

        const talismanY = L.footH + L.bodyH * 0.56;
        const talismanZ = L.rBelly + 0.018 * S;
        const talismanW = 0.068 * S;
        const talismanH = 0.118 * S;
        const talismanGeo = makeRoundedBox(talismanW, talismanH, 0.009 * S, 0.003 * S, 1, 2.4);
        const talismanMesh = markNamedPart(makeMesh('urn_front_talisman', talismanGeo, matPaper));
        talismanMesh.position.set(0, talismanY, talismanZ);
        animGroup.add(talismanMesh);
        talismanGeo.dispose();

        mountSurfaceDecal('urn_front_talisman_decal', talismanMesh, matTalismanDecal, [talismanW * 0.88, talismanH * 0.88], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0035 * S
        });

        const cordDropGeo = makeTaperedTube([
            [0, waxKnotY - 0.008 * S, L.rNeck * 1.06],
            [0, L.footH + L.bodyH * 0.86, evalOuterR(L.footH + L.bodyH * 0.86) + 0.016 * S],
            [0, talismanY + talismanH * 0.46, talismanZ]
        ], 0.0045 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('urn_talisman_cord', cordDropGeo, matCord));
        cordDropGeo.dispose();

        const claspY = L.footH + L.bodyH * 0.68;
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.095 * S, 0.018 * S, 0.005 * S, 2, 2.3));
        const rearClasp = markNamedPart(makeMesh('urn_rear_clasp', claspGeo, matMetal));
        rearClasp.position.set(0, claspY, -(evalOuterR(claspY) + 0.004 * S));
        rearClasp.rotation.x = 0.24;
        animGroup.add(rearClasp);
        claspGeo.dispose();
    }

    if (L.hasSpiritHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.footH + L.bodyH * 0.60, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });

        const matHaloMetal = makeMat('mat_urn_halo_ring', 'metal_hardware', {
            color: pal.metal,
            roughness: 0.24,
            metalness: 0.56,
            hdrMetalness: 0.90,
            aoAxis: 'radial_y'
        });
        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.0055 * S, 8, 28);
        haloGeo.rotateX(Math.PI * 0.5);
        const haloMesh = markNamedPart(makeMesh('urn_spirit_halo_ring', haloGeo, matHaloMetal, false));
        haloMesh.userData.allowFloat = true;
        ring1Offset.add(haloMesh);
        haloGeo.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0));
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const ember = makeMesh(`urn_spirit_ember_${i + 1}`, emberGeo, matSpirit, false);
            ember.position.set(Math.cos(ang) * L.rHalo, 0, Math.sin(ang) * L.rHalo);
            ember.userData.allowFloat = true;
            ring1Offset.add(ember);
        }
        emberGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.footH + L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', corePivot, [0, 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider([plinthMesh, bodyMesh, neckMesh, lidMesh], {
        name: 'col_urn_main',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
    });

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