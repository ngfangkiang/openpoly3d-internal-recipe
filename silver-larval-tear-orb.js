// Asset: silver_larval_tear_orb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'silver_larval_tear_orb',
    name: 'Silver Larval Tear Orb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic', 'rebirth_catalyst'],
    sceneTags: ['orb', 'relic', 'larval_tear', 'silver', 'loot', 'pickup', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadius: { type: 'number', group: 'proportion', default: 0.145, min: 0.115, max: 0.175, step: 0.015 },
        hasFiligreeCrown: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Larval Tear', values: { rarity: 'legendary', accentColor: '', orbRadius: 0.145, hasFiligreeCrown: true, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Dewdrop', values: { rarity: 'rare', accentColor: '', orbRadius: 0.115, hasFiligreeCrown: false, hasOrbitRings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Sovereign Rebirth Orb', values: { rarity: 'legendary', accentColor: '', orbRadius: 0.175, hasFiligreeCrown: true, hasOrbitRings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Mimic Tear', values: { rarity: 'epic', accentColor: '#00E5FF', orbRadius: 0.150, hasFiligreeCrown: true, hasOrbitRings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Uncaged Astral Core', values: { rarity: 'epic', accentColor: '#C49BFF', orbRadius: 0.145, hasFiligreeCrown: false, hasOrbitRings: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'astral_rebirth_chalice', 'silver_mimic_chest', 'lunar_rune_sigil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadius = clamp(options.orbRadius, 0.115, 0.175, 0.145);
    const hasFiligreeCrown = options.hasFiligreeCrown !== undefined ? Boolean(options.hasFiligreeCrown) : true;
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, orbRadius, hasFiligreeCrown, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#6CC4FF', silver: '#B8C4D0', darkSilver: '#5D6878', cushion: '#2B3A52', stone: '#444B57' },
        epic: { core: '#B388FF', silver: '#C6D0DE', darkSilver: '#626B7D', cushion: '#32294D', stone: '#3F4452' },
        legendary: { core: '#9CEBFF', silver: '#D2DCE8', darkSilver: '#687488', cushion: '#232C44', stone: '#3A414D' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.core);

    const rOrb = orbRadius * S;
    const baseH = 0.088 * S;
    const orbBotY = baseH - 0.012 * S;
    const orbH = rOrb * 2.28;
    const orbCenterY = orbBotY + rOrb * 1.02;
    const orbTopY = orbBotY + orbH;

    const L = strictLayout({
        S,
        rOrb,
        rBase: rOrb * 0.86,
        rCollar: rOrb * 0.72,
        baseH,
        orbBotY,
        orbH,
        orbCenterY,
        orbTopY,
        rRing1: rOrb + 0.036 * S,
        rRing2: rOrb + 0.056 * S,
        hasFiligreeCrown,
        hasOrbitRings
    });

    const matStone = makeMat('mat_orb_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCushion = makeMat('mat_orb_velvet', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matSilver = makeMat('mat_orb_silver', 'metal_hardware', {
        color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingSilver = makeMat('mat_orb_ring_silver', 'metal_hardware', {
        color: pal.silver, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matDarkSilver = makeMat('mat_orb_tarnished', 'secondary_trim', {
        color: pal.darkSilver, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80
    });
    const matLarva = makeMat('mat_orb_larva_skin', 'organic_skin', {
        color: '#E2EAF4', roughness: 0.38, metalness: 0.16, aoMode: 'cool'
    });
    const matCoreGlow = makeMat('mat_orb_emissive_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_orb_outer_glass', 'glass_clear', {
        color: '#E6F5FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });

    const matRuneDecal = makeCanvasDecal('mat_orb_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E2738';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D2DCE8';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.026;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.54, Math.PI * 0.2, Math.PI * 1.65);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.38);
        ctx.quadraticCurveTo(cx + r * 0.24, cy + r * 0.08, cx, cy + r * 0.32);
        ctx.quadraticCurveTo(cx - r * 0.24, cy + r * 0.08, cx, cy - r * 0.38);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_orb_plinth_stone) matByName.mat_orb_plinth_stone.color.set(p.stone);
        if (matByName.mat_orb_velvet) matByName.mat_orb_velvet.color.set(p.cushion);
        if (matByName.mat_orb_silver) matByName.mat_orb_silver.color.set(p.silver);
        if (matByName.mat_orb_ring_silver) matByName.mat_orb_ring_silver.color.set(p.silver);
        if (matByName.mat_orb_tarnished) matByName.mat_orb_tarnished.color.set(p.darkSilver);
        if (matByName.mat_orb_emissive_core) {
            matByName.mat_orb_emissive_core.color.set(g);
            setDayEmissive(matByName.mat_orb_emissive_core, g, 0.35);
            setNightEmissive(matByName.mat_orb_emissive_core, g, 1.45);
        }
        if (matByName.mat_orb_rune_decal) {
            setDayEmissive(matByName.mat_orb_rune_decal, g, 0.15);
            setNightEmissive(matByName.mat_orb_rune_decal, g, 0.85);
        }
    });

    const evalOrbOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.orbBotY) / L.orbH));
        if (u <= 0.56) {
            const t = u / 0.56;
            return L.rOrb * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.56) / 0.44;
        return L.rOrb * Math.pow(Math.cos(t * Math.PI * 0.5), 1.38);
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 1.04, 0], [L.rBase * 1.04, 0.018 * S],
        [L.rBase * 0.94, 0.028 * S], [L.rBase * 0.84, 0.056 * S],
        [L.rCollar * 0.96, L.baseH * 0.82], [0, L.baseH * 0.82]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.72], [L.rCollar * 1.04, L.baseH * 0.74],
        [L.rCollar * 1.08, L.baseH * 0.92], [L.rCollar * 0.94, L.baseH * 1.04],
        [L.rCollar * 0.76, L.baseH * 0.92], [0, L.baseH * 0.78]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('plinth_silver_collar', collarGeo, matDarkSilver)));
    collarGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.baseH * 0.76], [L.rCollar * 0.74, L.baseH * 0.76],
        [L.rCollar * 0.78, L.baseH * 0.94], [L.rCollar * 0.56, L.baseH * 1.02],
        [0, L.baseH * 0.88]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('plinth_velvet_cushion', cushionGeo, matCushion)));
    cushionGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const footGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.044 * S, 0.008 * S, 2, 2.4);
        const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matSilver);
        foot.position.set(Math.sin(ang) * L.rBase * 0.92, 0.015 * S, Math.cos(ang) * L.rBase * 0.92);
        foot.rotation.y = ang;
        animGroup.add(foot);
        footGeo.dispose();
    }

    const medalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.022 * S, 2, 2.2));
    const medalMesh = markNamedPart(makeMesh('plinth_front_medallion', medalGeo, matSilver));
    medalMesh.position.set(0, L.baseH * 0.46, L.rBase * 0.94);
    animGroup.add(medalMesh);
    medalGeo.dispose();

    mountSurfaceDecal('plinth_rune_decal', medalMesh, matRuneDecal, [0.042 * S, 0.042 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.040 * S, 0.020 * S, 0.007 * S, 2, 2.3));
    const claspMesh = makeMesh('plinth_rear_clasp', claspGeo, matSilver);
    claspMesh.position.set(0, L.baseH * 0.48, -L.rBase * 0.92);
    animGroup.add(claspMesh);
    claspGeo.dispose();

    const orbPts = [];
    const orbSegs = 22;
    for (let i = 0; i <= orbSegs; i++) {
        const u = i / orbSegs;
        const y = L.orbBotY + u * L.orbH;
        const r = i === 0 || i === orbSegs ? 0 : Math.max(0.001 * S, evalOrbOuterR(y));
        orbPts.push([r, y]);
    }
    const orbGlassGeo = makeLatheProfile(orbPts, 24);
    animGroup.add(markNamedPart(makeMesh('orb_outer_glass', orbGlassGeo, matGlass, false)));
    orbGlassGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.007 * S, bobHz: 0.8 }
    });

    const coilPts = [];
    const coilRads = [];
    const rCoil = L.rOrb * 0.46;
    const coilSteps = 14;
    for (let i = 0; i <= coilSteps; i++) {
        const t = i / coilSteps;
        const ang = -Math.PI * 0.65 + t * Math.PI * 1.72;
        const rad = rCoil * (1.0 - t * 0.24);
        const px = Math.cos(ang) * rad * 0.88;
        const py = Math.sin(ang) * rad + (0.012 - t * 0.022) * S;
        const pz = Math.sin(t * Math.PI * 2.0) * L.rOrb * 0.14;
        coilPts.push([px, py, pz]);
        const rTube = L.rOrb * (0.175 * Math.sin(Math.pow(t, 0.72) * Math.PI) + 0.055 * (1 - t));
        coilRads.push(Math.max(0.008 * S, rTube));
    }
    const larvaCoilGeo = makeTaperedTube(coilPts, coilRads, 18, 10, { profile: 'round', capEnds: true });
    const larvaCoilMesh = markNamedPart(makeMesh('larva_body_coil', larvaCoilGeo, matLarva, false));
    larvaCoilMesh.userData.allowFloat = true;
    corePivot.add(larvaCoilMesh);
    larvaCoilGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const idx = 2 + i * 2;
        const pt = coilPts[idx];
        const segGeo = makeSmoothBlob(L.rOrb * (0.135 - i * 0.012), {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 31 + i
        });
        const segMesh = makeMesh(`larva_segment_${i + 1}`, segGeo, matSilver, false);
        segMesh.position.set(pt[0] * 1.12, pt[1] * 1.10, pt[2]);
        segMesh.userData.allowFloat = true;
        corePivot.add(segMesh);
        segGeo.dispose();
    }

    const nucGeo = makeLatheProfile([
        [0, -L.rOrb * 0.26], [L.rOrb * 0.22, -L.rOrb * 0.14],
        [L.rOrb * 0.24, L.rOrb * 0.02], [L.rOrb * 0.12, L.rOrb * 0.22],
        [0, L.rOrb * 0.34]
    ], 14);
    const nucMesh = markNamedPart(makeMesh('larva_tear_nucleus', nucGeo, matCoreGlow, false));
    nucMesh.position.set(0, -L.rOrb * 0.04, 0);
    nucMesh.userData.allowFloat = true;
    corePivot.add(nucMesh);
    nucGeo.dispose();

    const moteGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [mi, mx, my, mz, ms] of [
        [1, 0.36, 0.42, 0.22, 1.0],
        [2, -0.40, 0.28, -0.20, 0.85],
        [3, 0.14, 0.62, -0.18, 0.78],
        [4, -0.22, -0.34, 0.32, 0.90]
    ]) {
        const mote = makeMesh(`larva_mote_${mi}`, moteGeo, matCoreGlow, false);
        mote.position.set(mx * L.rOrb, my * L.rOrb, mz * L.rOrb);
        mote.scale.setScalar(ms);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    if (hasFiligreeCrown) {
        const clawTipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const clawPts = [];
            const clawRads = [];
            for (let k = 0; k <= 7; k++) {
                const t = k / 7;
                const y = L.baseH * 0.84 + t * (L.rOrb * 1.48);
                const r = evalOrbOuterR(y) + (0.008 + 0.004 * Math.sin(t * Math.PI)) * S;
                clawPts.push([c * r, y, s * r]);
                clawRads.push((0.0085 - t * 0.0032) * S);
            }
            const clawGeo = makeTaperedTube(clawPts, clawRads, 10, 6, { profile: 'strap', capEnds: true });
            animGroup.add(makeMesh(`orb_filigree_claw_${i + 1}`, clawGeo, matSilver));
            clawGeo.dispose();

            const tipPt = clawPts[clawPts.length - 1];
            const tipMesh = makeMesh(`orb_claw_bead_${i + 1}`, clawTipGeo, matSilver);
            tipMesh.position.set(tipPt[0], tipPt[1], tipPt[2]);
            animGroup.add(tipMesh);
        }
        clawTipGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const stud = makeMesh(`plinth_collar_stud_${i + 1}`, studGeo, matSilver);
            stud.position.set(Math.cos(ang) * L.rCollar * 1.07, L.baseH * 0.86, Math.sin(ang) * L.rCollar * 1.07);
            animGroup.add(stud);
        }
        studGeo.dispose();

        const crownY = L.orbTopY - 0.018 * S;
        const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, crownY - 0.004 * S], [0.028 * S, crownY],
            [0.036 * S, crownY + 0.014 * S], [0.018 * S, crownY + 0.028 * S],
            [0, crownY + 0.032 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('orb_crown_collar', crownCollarGeo, matSilver)));
        crownCollarGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, crownY + 0.024 * S], [0.014 * S, crownY + 0.034 * S],
            [0.006 * S, crownY + 0.068 * S], [0, crownY + 0.084 * S]
        ], 12));
        animGroup.add(makeMesh('orb_crown_finial', finialGeo, matDarkSilver));
        finialGeo.dispose();

        const pearlGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
        const pearlMesh = makeMesh('orb_crown_pearl', pearlGeo, matCoreGlow, false);
        pearlMesh.position.set(0, crownY + 0.044 * S, 0);
        animGroup.add(pearlMesh);
        pearlGeo.dispose();
    }

    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.28] });
        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1, -0.006 * S], [L.rRing1 + 0.010 * S, -0.004 * S],
            [L.rRing1 + 0.010 * S, 0.004 * S], [L.rRing1, 0.006 * S],
            [L.rRing1, -0.006 * S]
        ], 28));
        const ring1Mesh = markNamedPart(makeMesh('orbit_ring_inner', ring1Geo, matRingSilver));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -12, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.36, 0, -0.34] });
        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2, -0.005 * S], [L.rRing2 + 0.009 * S, -0.003 * S],
            [L.rRing2 + 0.009 * S, 0.003 * S], [L.rRing2, 0.005 * S],
            [L.rRing2, -0.005 * S]
        ], 30));
        const ring2Mesh = markNamedPart(makeMesh('orbit_ring_outer', ring2Geo, matRingSilver));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (const [host, rVal, tag] of [
            [ring1Offset, L.rRing1 + 0.005 * S, 'inner'],
            [ring2Offset, L.rRing2 + 0.0045 * S, 'outer']
        ]) {
            for (const [ni, sgn] of [[1, 1], [2, -1]]) {
                const nodeMesh = makeMesh(`orbit_ring_${tag}_gem_${ni}`, nodeGeo, matCoreGlow, false);
                nodeMesh.position.set(sgn * rVal, 0, 0);
                nodeMesh.userData.allowFloat = true;
                host.add(nodeMesh);
            }
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}