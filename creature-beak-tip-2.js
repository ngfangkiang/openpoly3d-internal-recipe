// Asset: creature_beak_tip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted raptor/griffin beak tip monster drop with keratin growth ridges, leather cradle, optional brass trophy mount, and runic essence core.

export const meta = {
    id: 'creature_beak_tip',
    name: 'Creature Beak Tip',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material', 'monster_trophy'],
    sceneTags: ['beak', 'monster_drop', 'loot', 'pickup', 'crafting', 'trophy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hookCurve: { type: 'number', group: 'proportion', default: 0.95, min: 0.55, max: 1.35, step: 0.10 },
        hasTrophyMount: { type: 'boolean', group: 'structure', default: true },
        hasRunicInlay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Griffin Beak',
            values: { rarity: 'epic', accentColor: '', hookCurve: 0.95, hasTrophyMount: true, hasRunicInlay: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Harvested Tip',
            values: { rarity: 'common', accentColor: '', hookCurve: 0.65, hasTrophyMount: false, hasRunicInlay: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Elder Phoenix Relic',
            values: { rarity: 'legendary', accentColor: '', hookCurve: 1.30, hasTrophyMount: true, hasRunicInlay: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Frost Roc Runic Beak',
            values: { rarity: 'rare', accentColor: '#00E5FF', hookCurve: 1.05, hasTrophyMount: true, hasRunicInlay: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Hooked Hunter Trophy',
            values: { rarity: 'common', accentColor: '#FF9E2C', hookCurve: 1.20, hasTrophyMount: true, hasRunicInlay: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['monster_fang_amulet', 'wyvern_scale_shard', 'hunter_bounty_pouch', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLoftSurface, makeTaperedTube, makeRoundedBox, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hookCurve = clamp(options.hookCurve, 0.55, 1.35, 0.95);
    const hasTrophyMount = options.hasTrophyMount !== undefined ? Boolean(options.hasTrophyMount) : true;
    const hasRunicInlay = options.hasRunicInlay !== undefined ? Boolean(options.hasRunicInlay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, hookCurve, hasTrophyMount, hasRunicInlay, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { beak: '#CFA05A', tip: '#4A392B', bone: '#EFE3CB', marrow: '#A68362', leather: '#6E4726', metal: '#8E99A8', glow: '#FF9E2C', wax: '#B83B45' },
        rare: { beak: '#4D617A', tip: '#222A36', bone: '#DCE6F0', marrow: '#6F7D8C', leather: '#3F342E', metal: '#B8C4D0', glow: '#00E5FF', wax: '#2F6FD6' },
        epic: { beak: '#B84A39', tip: '#36201D', bone: '#F2E5CF', marrow: '#9A6B54', leather: '#5A3A22', metal: '#D4A24C', glow: '#FF9E2C', wax: '#C93B4B' },
        legendary: { beak: '#DFB452', tip: '#4A2B1D', bone: '#FFF6E5', marrow: '#B57B52', leather: '#6A2E35', metal: '#E6B84C', glow: '#FF3B6B', wax: '#9E2A47' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hookCurve,
        beakLen: 0.42 * S,
        baseZ: -0.18 * S,
        baseY: 0.086 * S,
        rBaseX: 0.084 * S,
        rBaseY: 0.088 * S,
        padH: 0.056 * S,
        padW: 0.195 * S,
        padD: 0.215 * S,
        padZ: -0.095 * S,
        rFerrule: 0.092 * S,
        rCore: 0.022 * S
    });

    const matBeak = makeMat('mat_beak_keratin', 'organic_skin', {
        color: pal.beak, roughness: 0.36, metalness: 0.06, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matTip = makeMat('mat_beak_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.28, metalness: 0.10, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBone = makeMat('mat_bone_core', 'stone_mineral', {
        color: pal.bone, roughness: 0.86, metalness: 0.0, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matMarrow = makeMat('mat_bone_marrow', 'wood_natural', {
        color: pal.marrow, roughness: 0.90, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_hunter_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_trophy_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_guild_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.32, metalness: 0.04
    });
    const matParchment = makeMat('mat_tag_parchment', 'wood_natural', {
        color: '#EBD9B7', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matEssence = makeMat('mat_essence_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('decal_bounty_tag', (ctx, w, h) => {
        ctx.fillStyle = '#EBD9B7';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.52);
        ctx.quadraticCurveTo(w * 0.54, h * 0.22, w * 0.78, h * 0.56);
        ctx.quadraticCurveTo(w * 0.56, h * 0.44, w * 0.26, h * 0.52);
        ctx.fill();
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#4A2B1D';
        ctx.fillText('APEX DROP', w * 0.5, h * 0.76, w * 0.78);
        ctx.font = 'bold 22px monospace';
        ctx.fillStyle = '#8C3B2B';
        ctx.fillText('TIER IV', w * 0.5, h * 0.88, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beak_keratin) matByName.mat_beak_keratin.color.set(p.beak);
        if (matByName.mat_beak_tip) matByName.mat_beak_tip.color.set(p.tip);
        if (matByName.mat_bone_core) matByName.mat_bone_core.color.set(p.bone);
        if (matByName.mat_bone_marrow) matByName.mat_bone_marrow.color.set(p.marrow);
        if (matByName.mat_hunter_leather) matByName.mat_hunter_leather.color.set(p.leather);
        if (matByName.mat_trophy_metal) matByName.mat_trophy_metal.color.set(p.metal);
        if (matByName.mat_guild_wax) matByName.mat_guild_wax.color.set(p.wax);
        if (matByName.mat_essence_core) {
            matByName.mat_essence_core.color.set(g);
            setDayEmissive(matByName.mat_essence_core, g, 0.32);
            setNightEmissive(matByName.mat_essence_core, g, 1.45);
        }
    });

    const evalBeakCenter = (u) => {
        const z = L.baseZ + u * L.beakLen;
        const archLift = Math.sin(u * Math.PI) * (0.036 + 0.016 * L.hookCurve) * S;
        const tipDrop = Math.pow(u, 2.2) * (0.022 + 0.034 * L.hookCurve) * S;
        return [0, L.baseY + archLift - tipDrop, z];
    };

    const evalBeakRadii = (u) => ({
        rx: L.rBaseX * Math.pow(1 - u * 0.90, 0.78),
        ry: L.rBaseY * Math.pow(1 - u * 0.89, 0.84)
    });

    const makeBeakSection = (pts = 16) => {
        const out = [];
        for (let i = 0; i < pts; i++) {
            const a = (i / pts) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            if (sa >= 0) {
                const px = ca * (1.0 - 0.16 * sa * sa);
                const py = sa * 1.12 + 0.12 * sa * sa * sa;
                out.push([px, py]);
            } else {
                const t = -sa;
                const px = ca * (1.0 - 0.05 * t);
                const py = -0.50 * Math.sin(t * Math.PI * 0.78) + 0.14 * t * t;
                out.push([px, py]);
            }
        }
        return out;
    };

    const beakProfile = makeBeakSection(16);
    const beakPath = [];
    const beakStations = [];
    const pathSteps = 12;
    for (let i = 0; i <= pathSteps; i++) {
        const u = i / pathSteps;
        beakPath.push(evalBeakCenter(u));
        const { rx, ry } = evalBeakRadii(u);
        beakStations.push({ t: u, profile: beakProfile, scaleX: rx, scaleY: ry });
    }

    const beakGeo = bakeConvexEdgeHighlight(makeLoftSurface(beakPath, beakStations, {
        tubularSeg: 24, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), 0.12);
    const beakMesh = markNamedPart(makeMesh('beak_upper_shell', beakGeo, matBeak));
    animGroup.add(beakMesh);
    beakGeo.dispose();

    const tipPath = [];
    const tipStations = [];
    for (let i = 0; i <= 5; i++) {
        const u = 0.74 + (i / 5) * 0.26;
        const p = evalBeakCenter(u);
        tipPath.push([p[0], p[1] - (i === 5 ? 0.004 * S : 0), p[2] + (i === 5 ? 0.014 * S : 0)]);
        const { rx, ry } = evalBeakRadii(u);
        const sMul = i === 5 ? 0.25 : 1.045;
        tipStations.push({ t: i / 5, profile: beakProfile, scaleX: rx * sMul, scaleY: ry * sMul });
    }
    const tipGeo = bakeConvexEdgeHighlight(makeLoftSurface(tipPath, tipStations, {
        tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('beak_tip_cap', tipGeo, matTip)));
    tipGeo.dispose();

    const palatePts = [];
    const palateRadii = [];
    for (let i = 0; i <= 7; i++) {
        const u = 0.06 + (i / 7) * 0.76;
        const p = evalBeakCenter(u);
        const { ry } = evalBeakRadii(u);
        palatePts.push([0, p[1] - ry * 0.26, p[2]]);
        palateRadii.push(L.rBaseX * 0.24 * (1 - u * 0.72));
    }
    const palateGeo = makeTaperedTube(palatePts, palateRadii, 12, 8, { profile: 'd_trim', aspect: 0.65, normalHint: [0, -1, 0] });
    animGroup.add(makeMesh('beak_lower_palate', palateGeo, matTip));
    palateGeo.dispose();

    const boneCoreGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rBaseX * 0.72, -0.020 * S], [L.rBaseX * 0.84, -0.008 * S],
        [L.rBaseX * 0.80, 0.028 * S], [0, 0.032 * S]
    ], 14, [1.0, 1.0, L.rBaseY / L.rBaseX]);
    const boneCoreMesh = markNamedPart(makeMesh('beak_bone_core', boneCoreGeo, matBone));
    boneCoreMesh.rotation.x = Math.PI * 0.5;
    boneCoreMesh.position.set(0, L.baseY + 0.008 * S, L.baseZ);
    animGroup.add(boneCoreMesh);
    boneCoreGeo.dispose();

    const marrowGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rBaseX * 0.44, -0.025 * S], [L.rBaseX * 0.52, -0.014 * S], [0, -0.010 * S]
    ], 12, [1.0, 1.0, L.rBaseY / L.rBaseX]);
    const marrowMesh = makeMesh('beak_marrow_plug', marrowGeo, matMarrow);
    marrowMesh.rotation.x = Math.PI * 0.5;
    marrowMesh.position.set(0, L.baseY + 0.006 * S, L.baseZ);
    animGroup.add(marrowMesh);
    marrowGeo.dispose();

    for (const [idx, uRidge] of [0.22, 0.42, 0.62].entries()) {
        const c = evalBeakCenter(uRidge);
        const { rx, ry } = evalBeakRadii(uRidge);
        const ridgePts = [];
        for (let k = -4; k <= 4; k++) {
            const frac = k / 4;
            const ang = frac * Math.PI * 0.42;
            const x = Math.sin(ang) * rx * 0.99;
            const y = c[1] + Math.cos(ang) * ry * 1.12;
            const z = c[2] - Math.abs(frac) * 0.024 * S;
            ridgePts.push([x, y, z]);
        }
        const ridgeGeo = makeTaperedTube(ridgePts, [0.0035 * S, 0.0082 * S, 0.0035 * S], 12, 6, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        animGroup.add(makeMesh(`beak_growth_ridge_${idx + 1}`, ridgeGeo, matTip));
        ridgeGeo.dispose();
    }

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const tPts = [];
        for (let k = 0; k <= 4; k++) {
            const u = 0.28 + (k / 4) * 0.34;
            const c = evalBeakCenter(u);
            const { rx, ry } = evalBeakRadii(u);
            const toothDip = k === 2 ? 0.014 * S : 0;
            tPts.push([sgn * rx * 0.96, c[1] - ry * 0.44 - toothDip, c[2]]);
        }
        const tomiumGeo = makeTaperedTube(tPts, [0.004 * S, 0.009 * S, 0.004 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`beak_tomium_${side}`, tomiumGeo, matTip));
        tomiumGeo.dispose();

        const nCenter = evalBeakCenter(0.16);
        const nRad = evalBeakRadii(0.16);
        const nostrilGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.036 * S, 0.005 * S, 2, 2.3);
        const nostrilMesh = makeMesh(`beak_nostril_${side}`, nostrilGeo, matTip);
        nostrilMesh.position.set(sgn * nRad.rx * 0.88, nCenter[1] + nRad.ry * 0.36, nCenter[2]);
        nostrilMesh.rotation.set(-0.18, sgn * 0.22, sgn * -0.15);
        animGroup.add(nostrilMesh);
        nostrilGeo.dispose();
    }

    const scarCenter = evalBeakCenter(0.52);
    const scarRad = evalBeakRadii(0.52);
    const scarGeo = makeRoundedBox(0.010 * S, 0.034 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const scarMesh = makeMesh('beak_battle_notch', scarGeo, matBone);
    scarMesh.position.set(scarRad.rx * 0.86, scarCenter[1] + scarRad.ry * 0.14, scarCenter[2]);
    scarMesh.rotation.set(0.35 + (rand() - 0.5) * 0.08, 0.18, -0.25);
    animGroup.add(scarMesh);
    scarGeo.dispose();

    const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.016 * S, 2, 2.35, 0.90);
    const padMesh = markNamedPart(makeMesh('beak_rest_pad', padGeo, matLeather));
    padMesh.position.set(0, L.padH * 0.5, L.padZ);
    animGroup.add(padMesh);
    padGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const bolsterGeo = makeRoundedBox(0.034 * S, 0.044 * S, L.padD * 0.84, 0.012 * S, 2, 2.3);
        const bolster = makeMesh(`beak_cradle_bolster_${side}`, bolsterGeo, matLeather);
        bolster.position.set(sgn * (L.rBaseX + 0.008 * S), L.padH + 0.012 * S, L.padZ);
        bolster.rotation.z = sgn * 0.24;
        animGroup.add(bolster);
        bolsterGeo.dispose();
    }

    for (const [wIdx, uWrap, zTilt] of [[1, 0.09, 0.012 * S], [2, 0.15, -0.012 * S]]) {
        const c = evalBeakCenter(uWrap);
        const { rx, ry } = evalBeakRadii(uWrap);
        const strapPts = [];
        for (let k = 0; k <= 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const sx = ca * (rx + 0.007 * S);
            const sy = c[1] + (sa >= 0 ? sa * (ry * 1.14 + 0.007 * S) : sa * (ry * 0.48 + 0.006 * S));
            const sz = c[2] + ca * zTilt;
            strapPts.push([sx, sy, sz]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.009 * S, 18, 6, { profile: 'strap', closed: true });
        animGroup.add(markNamedPart(makeMesh(`beak_leather_wrap_${wIdx}`, strapGeo, matLeather)));
        strapGeo.dispose();
    }

    const knotCenter = evalBeakCenter(0.12);
    const knotRad = evalBeakRadii(0.12);
    const knotGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.026 * S, 0.009 * S, 2, 2.4);
    const knotMesh = makeMesh('beak_cord_knot', knotGeo, matLeather);
    knotMesh.position.set(-(knotRad.rx + 0.012 * S), knotCenter[1] + 0.006 * S, knotCenter[2]);
    knotMesh.rotation.set(0.2, 0.3, -0.15);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    if (hasTrophyMount) {
        const ferrulePts = [];
        for (let k = 0; k <= 16; k++) {
            const ang = (k / 16) * Math.PI * 2;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const fx = ca * (L.rBaseX + 0.010 * S);
            const fy = L.baseY + (sa >= 0 ? sa * (L.rBaseY * 1.15 + 0.010 * S) : sa * (L.rBaseY * 0.50 + 0.008 * S));
            ferrulePts.push([fx, fy, L.baseZ + 0.014 * S]);
        }
        const ferruleGeo = bakeConvexEdgeHighlight(makeTaperedTube(ferrulePts, 0.015 * S, 20, 8, { profile: 'strap', closed: true }), 0.18);
        animGroup.add(markNamedPart(makeMesh('trophy_ferrule_collar', ferruleGeo, matMetal)));
        ferruleGeo.dispose();

        const rimPts = ferrulePts.map(([fx, fy]) => [fx * 1.03, fy, L.baseZ - 0.006 * S]);
        const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.008 * S, 18, 6, { profile: 'round', closed: true }), 0.16);
        animGroup.add(makeMesh('trophy_ferrule_rim', rimGeo, matMetal));
        rimGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (const [rIdx, ang] of [0.18 * Math.PI, 0.82 * Math.PI, 1.18 * Math.PI, 1.82 * Math.PI].entries()) {
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const rxPos = ca * (L.rBaseX + 0.016 * S);
            const ryPos = L.baseY + (sa >= 0 ? sa * (L.rBaseY * 1.16 + 0.014 * S) : sa * (L.rBaseY * 0.52 + 0.012 * S));
            const rivet = makeMesh(`trophy_rivet_${rIdx + 1}`, rivetGeo, matMetal);
            rivet.position.set(rxPos, ryPos, L.baseZ + 0.014 * S);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        const ringPts = [];
        const rLoop = 0.024 * S;
        for (let k = 0; k <= 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rLoop, L.baseY + L.rBaseY * 1.16 + 0.020 * S + Math.sin(a) * rLoop * 0.65, L.baseZ - 0.012 * S - Math.sin(a) * rLoop * 0.75]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0055 * S, 14, 6, { closed: true }), 0.16);
        animGroup.add(markNamedPart(makeMesh('trophy_lanyard_ring', ringGeo, matMetal)));
        ringGeo.dispose();

        const tagGeo = makeRoundedBox(0.068 * S, 0.084 * S, 0.010 * S, 0.0035 * S, 1, 2.3);
        const tagMesh = markNamedPart(makeMesh('trophy_bounty_tag', tagGeo, matParchment));
        tagMesh.position.set(-(L.rBaseX + 0.044 * S), L.baseY - 0.010 * S, L.baseZ + 0.036 * S);
        tagMesh.rotation.set(0.08, -0.58, 0.14);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('trophy_tag_decal', tagMesh, matTagDecal, [0.056 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const cordGeo = makeTaperedTube([
            [-(L.rBaseX + 0.012 * S), L.baseY + 0.018 * S, L.baseZ + 0.018 * S],
            [-(L.rBaseX + 0.034 * S), L.baseY + 0.026 * S, L.baseZ + 0.028 * S],
            [-(L.rBaseX + 0.044 * S), L.baseY + 0.028 * S, L.baseZ + 0.036 * S]
        ], 0.0042 * S, 8, 6);
        animGroup.add(makeMesh('trophy_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const waxGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0], [0.014 * S, 0.006 * S], [0.009 * S, 0.009 * S], [0, 0.009 * S]
        ], 10);
        const waxMesh = makeMesh('trophy_wax_seal', waxGeo, matWax);
        waxMesh.rotation.x = Math.PI * 0.5;
        waxMesh.position.set(0, 0.030 * S, 0.005 * S);
        tagMesh.add(waxMesh);
        waxGeo.dispose();
    }

    if (hasRunicInlay) {
        const cCore = evalBeakCenter(0.32);
        const rCoreSlice = evalBeakRadii(0.32);
        const coreY = cCore[1] + rCoreSlice.ry * 1.13;
        const coreZ = cCore[2];

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [L.rCore * 1.38, -0.012 * S], [L.rCore * 1.48, 0.006 * S],
            [L.rCore * 1.12, 0.014 * S], [L.rCore * 0.85, 0.006 * S], [0, 0.002 * S]
        ], 8), 0.18);
        const bezelMesh = markNamedPart(makeMesh('beak_rune_bezel', bezelGeo, matMetal));
        bezelMesh.position.set(0, coreY, coreZ);
        bezelMesh.rotation.x = 0.06;
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY + 0.018 * S, coreZ], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: {
                spinRpm: roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 18,
                spinAxis: 'y',
                bobAmpMeters: 0.004 * S,
                bobHz: 1.1
            }
        });
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.92, 0));
        gemGeo.scale(0.85, 1.35, 0.85);
        corePivot.add(markNamedPart(makeMesh('beak_essence_crystal', gemGeo, matEssence, false)));
        gemGeo.dispose();

        const veinPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = 0.36 + (k / 6) * 0.38;
            const p = evalBeakCenter(u);
            const r = evalBeakRadii(u);
            veinPts.push([0, p[1] + r.ry * 1.14, p[2]]);
        }
        const veinGeo = makeTaperedTube(veinPts, [0.0065 * S, 0.0052 * S, 0.0028 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh('beak_rune_channel', veinGeo, matEssence, false));
        veinGeo.dispose();

        const pinGeo = new THREE.OctahedronGeometry(0.0085 * S, 0);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const p = evalBeakCenter(0.32);
            const r = evalBeakRadii(0.32);
            const pin = makeMesh(`beak_essence_stud_${side}`, pinGeo, matEssence, false);
            pin.position.set(sgn * (r.rx * 0.96), p[1] + r.ry * 0.34, p[2]);
            animGroup.add(pin);
        }
        pinGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + 0.02 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_beak_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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