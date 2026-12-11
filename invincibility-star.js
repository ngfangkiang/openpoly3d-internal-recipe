// Asset: invincibility_star | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'invincibility_star',
    name: 'Invincibility Star',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_buff', 'invincibility_relic'],
    sceneTags: ['star', 'powerup', 'invincibility', 'pickup', 'relic', 'arcade', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        starPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasPedestalBase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solar Invincibility Star',
            values: { rarity: 'legendary', accentColor: '', starPlumpness: 1.0, hasOrbitRings: true, hasPedestalBase: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Astral Star',
            values: { rarity: 'rare', accentColor: '', starPlumpness: 0.8, hasOrbitRings: false, hasPedestalBase: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Supernova Relic',
            values: { rarity: 'legendary', accentColor: '', starPlumpness: 1.3, hasOrbitRings: true, hasPedestalBase: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Prism Star',
            values: { rarity: 'epic', accentColor: '#00E5FF', starPlumpness: 1.05, hasOrbitRings: true, hasPedestalBase: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Arcade Star',
            values: { rarity: 'epic', accentColor: '#FF3B6B', starPlumpness: 0.9, hasOrbitRings: true, hasPedestalBase: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['speed_boost_bolt', 'shield_bubble_orb', 'extra_life_heart', 'coin_stack_trophy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile, makeRoundedBox,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const starPlumpness = clamp(options.starPlumpness, 0.75, 1.35, 1.0);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasPedestalBase = options.hasPedestalBase !== undefined ? Boolean(options.hasPedestalBase) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, starPlumpness, hasOrbitRings, hasPedestalBase, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { body: '#4CC9F0', brass: '#B8C4D0', velvet: '#274C77', core: '#00E5FF', blush: '#FF9EBB' },
        epic: { body: '#FFB703', brass: '#D4A24C', velvet: '#4A2C6B', core: '#FF3B6B', blush: '#FF8A80' },
        legendary: { body: '#FFD23F', brass: '#E2B14C', velvet: '#2F4F8F', core: '#FF9E2C', blush: '#FF8A80' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);

    const rStarOuter = 0.162 * S;
    const rStarInner = 0.088 * S;
    const maxBodyOuterR = rStarOuter + 0.018 * S;
    const baseH = (hasPedestalBase ? 0.078 : 0.032) * S;
    const starCenterY = (hasPedestalBase ? 0.268 : 0.222) * S;

    const L = strictLayout({
        S,
        starPlumpness,
        hasOrbitRings,
        hasPedestalBase,
        rStarOuter,
        rStarInner,
        maxBodyOuterR,
        starDepth: 0.044 * S * starPlumpness,
        starBevel: 0.022 * S * starPlumpness,
        baseH,
        rBase: (hasPedestalBase ? 0.132 : 0.092) * S,
        starCenterY,
        rBackBezel: 0.068 * S,
        rCoreGem: 0.034 * S,
        rRing1: maxBodyOuterR + 0.034 * S,
        rRing2: maxBodyOuterR + 0.056 * S,
        rEye: 0.014 * S,
        eyeH: 0.042 * S,
        rBlush: 0.016 * S
    });

    const matStarBody = makeMat('mat_star_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.62,
        aoMode: 'warm', aoAxis: 'y', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_star_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'y'
    });
    const matOrbitRing = makeMat('mat_star_orbit_ring', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matStone = makeMat('mat_star_stone', 'stone_mineral', {
        color: '#3A414A', roughness: 0.88, metalness: 0.03, microKind: 'stone',
        aoMode: 'cool', aoAxis: 'y'
    });
    const matVelvet = makeMat('mat_star_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold',
        aoMode: 'warm', aoAxis: 'y'
    });
    const matEyeDark = makeMat('mat_star_eye', 'secondary_trim', {
        color: '#181C26', roughness: 0.10, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_star_catchlight', 'glass_clear', {
        color: '#FFFFFF', roughness: 0.08, metalness: 0.05
    });
    const matBlush = makeMat('mat_star_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matCore = makeMat('mat_star_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_star_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#24304A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFE8A3';
        ctx.lineWidth = Math.max(2, w * 0.018);
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI * 0.5 + i * (Math.PI / 5);
            const rr = i % 2 === 0 ? r * 0.72 : r * 0.34;
            const px = cx + Math.cos(a) * rr;
            const py = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFF6D6';
        for (let i = 0; i < 5; i++) {
            const a = -Math.PI * 0.5 + (i + 0.5) * (Math.PI * 2 / 5);
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76, w * 0.025, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_star_body) matByName.mat_star_body.color.set(p.body);
        if (matByName.mat_star_brass) matByName.mat_star_brass.color.set(p.brass);
        if (matByName.mat_star_orbit_ring) matByName.mat_star_orbit_ring.color.set(p.brass);
        if (matByName.mat_star_velvet) matByName.mat_star_velvet.color.set(p.velvet);
        if (matByName.mat_star_blush) matByName.mat_star_blush.color.set(p.blush);
        if (matByName.mat_star_core) {
            matByName.mat_star_core.color.set(g);
            setDayEmissive(matByName.mat_star_core, g, 0.42);
            setNightEmissive(matByName.mat_star_core, g, 1.45);
        }
    });

    const makeStarPoints2D = (rOut, rIn) => {
        const pts = [];
        for (let i = 0; i < 10; i++) {
            const ang = Math.PI * 0.5 + i * (Math.PI / 5);
            const rr = i % 2 === 0 ? rOut : rIn;
            pts.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
        }
        return pts;
    };

    const starBodyGeo = makeBeveledExtrude(
        makeStarPoints2D(L.rStarOuter, L.rStarInner),
        L.starDepth,
        L.starBevel,
        { axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3, bevelDepth: L.starBevel * 1.15, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.22 }
    );
    starBodyGeo.computeBoundingBox();
    const starHalfZ = starBodyGeo.boundingBox.max.z;
    const starBodyMesh = markNamedPart(makeMesh('star_body_primary', starBodyGeo, matStarBody));
    starBodyMesh.position.set(0, L.starCenterY, 0);
    animGroup.add(starBodyMesh);
    starBodyGeo.dispose();

    const pillowDepth = L.starDepth + 0.018 * S * starPlumpness;
    const pillowBevel = L.starBevel * 0.85;
    const starPillowGeo = makeBeveledExtrude(
        makeStarPoints2D(L.rStarOuter * 0.66, L.rStarInner * 0.72),
        pillowDepth,
        pillowBevel,
        { axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelDepth: pillowBevel * 1.1, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.18 }
    );
    starPillowGeo.computeBoundingBox();
    const pillowHalfZ = starPillowGeo.boundingBox.max.z;
    const starPillowMesh = markNamedPart(makeMesh('star_pillow_crest', starPillowGeo, matStarBody));
    starPillowMesh.position.set(0, L.starCenterY, 0);
    animGroup.add(starPillowMesh);
    starPillowGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S],
        [0.022 * S, -0.020 * S],
        [0.024 * S, -0.006 * S],
        [0.018 * S, 0.008 * S],
        [0.010 * S, 0.016 * S],
        [0, 0.018 * S]
    ], 12));
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 5; i++) {
        const angOut = Math.PI * 0.5 + i * (Math.PI * 2 / 5);
        const cap = makeMesh(`star_tip_cap_${i + 1}`, tipCapGeo, matBrass);
        cap.position.set(Math.cos(angOut) * (L.rStarOuter - 0.002 * S), L.starCenterY + Math.sin(angOut) * (L.rStarOuter - 0.002 * S), 0);
        cap.rotation.z = angOut - Math.PI * 0.5;
        animGroup.add(cap);

        const angIn = Math.PI * 0.5 + (i + 0.5) * (Math.PI * 2 / 5);
        const riv = makeMesh(`star_valley_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(angIn) * (L.rStarInner - 0.002 * S), L.starCenterY + Math.sin(angIn) * (L.rStarInner - 0.002 * S), 0);
        animGroup.add(riv);
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    const eyeGeo = makeRoundedBox(L.rEye * 1.45, L.eyeH, 0.018 * S, 0.007 * S, 2, 2.6);
    const catchGeo = new THREE.SphereGeometry(0.0046 * S, 8, 6);
    const blushGeo = makeRoundedBox(L.rBlush * 1.65, L.rBlush * 0.95, 0.010 * S, 0.0045 * S, 2, 2.5);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const eyeX = sgn * 0.036 * S;
        const eyeY = L.starCenterY + 0.014 * S;
        const eyeMesh = markNamedPart(makeMesh(`star_eye_${tag}`, eyeGeo, matEyeDark));
        eyeMesh.position.set(eyeX, eyeY, pillowHalfZ - 0.002 * S);
        animGroup.add(eyeMesh);

        const catchMesh = makeMesh(`star_eye_catchlight_${tag}`, catchGeo, matCatchlight, false);
        catchMesh.position.set(eyeX + 0.003 * S, eyeY + 0.009 * S, pillowHalfZ + 0.006 * S);
        animGroup.add(catchMesh);

        const blushMesh = makeMesh(`star_cheek_blush_${tag}`, blushGeo, matBlush, false);
        blushMesh.position.set(sgn * 0.062 * S, L.starCenterY - 0.012 * S, starHalfZ - 0.001 * S);
        animGroup.add(blushMesh);
    }
    eyeGeo.dispose();
    catchGeo.dispose();
    blushGeo.dispose();

    const smilePts = [
        [-0.018 * S, L.starCenterY - 0.018 * S, pillowHalfZ + 0.001 * S],
        [-0.009 * S, L.starCenterY - 0.026 * S, pillowHalfZ + 0.003 * S],
        [0, L.starCenterY - 0.028 * S, pillowHalfZ + 0.0035 * S],
        [0.009 * S, L.starCenterY - 0.026 * S, pillowHalfZ + 0.003 * S],
        [0.018 * S, L.starCenterY - 0.018 * S, pillowHalfZ + 0.001 * S]
    ];
    const smileGeo = makeTaperedTube(smilePts, 0.0036 * S, 10, 6);
    animGroup.add(makeMesh('star_smile_arc', smileGeo, matEyeDark, false));
    smileGeo.dispose();

    const backBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBackBezel, 0],
        [L.rBackBezel * 0.94, 0.016 * S],
        [L.rBackBezel * 0.78, 0.016 * S],
        [L.rBackBezel * 0.72, 0.010 * S],
        [0, 0.010 * S]
    ], 18));
    backBezelGeo.rotateX(-Math.PI * 0.5);
    const backBezelMesh = markNamedPart(makeMesh('star_back_bezel', backBezelGeo, matBrass));
    backBezelMesh.position.set(0, L.starCenterY, -(pillowHalfZ - 0.006 * S));
    animGroup.add(backBezelMesh);
    backBezelGeo.dispose();

    mountSurfaceDecal('star_back_rune_decal', backBezelMesh, matRuneDecal, [L.rBackBezel * 1.48, L.rBackBezel * 1.48], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.starCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: roleProfile.idleMotion.spinRpm || 16, spinAxis: 'z' }
    });

    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), 0.16);
    coreGemGeo.scale(1.0, 1.0, 0.62);
    const backCoreGem = markNamedPart(makeMesh('star_core_crystal', coreGemGeo, matCore, false));
    backCoreGem.position.set(0, 0, -(pillowHalfZ + 0.014 * S));
    corePivot.add(backCoreGem);

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.16);
    crownGemGeo.scale(0.95, 1.25, 0.65);
    const frontCrownGem = markNamedPart(makeMesh('star_crown_gem', crownGemGeo, matCore, false));
    frontCrownGem.position.set(0, 0.068 * S, pillowHalfZ - 0.002 * S);
    animGroup.add(frontCrownGem);
    coreGemGeo.dispose();
    crownGemGeo.dispose();

    const valleyY = L.starCenterY - L.rStarInner;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.014 * S],
        [0.028 * S, L.baseH - 0.014 * S],
        [0.018 * S, (L.baseH + valleyY) * 0.5],
        [0.022 * S, valleyY + 0.018 * S],
        [0, valleyY + 0.020 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('star_cradle_stem', stemGeo, matBrass)));
    stemGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.016 * S, valleyY - 0.012 * S],
        [0.032 * S, valleyY - 0.006 * S],
        [0.032 * S, valleyY + 0.008 * S],
        [0.016 * S, valleyY + 0.012 * S]
    ], 14));
    animGroup.add(makeMesh('star_cradle_collar', collarGeo, matBrass));
    collarGeo.dispose();

    let baseMesh = null;
    if (hasPedestalBase) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase, 0],
            [L.rBase, 0.022 * S],
            [L.rBase * 0.90, 0.032 * S],
            [L.rBase * 0.84, L.baseH - 0.012 * S],
            [L.rBase * 0.78, L.baseH],
            [0, L.baseH]
        ], 8));
        baseMesh = markNamedPart(makeMesh('star_base_plinth', plinthGeo, matStone));
        animGroup.add(baseMesh);
        plinthGeo.dispose();

        const velvetGeo = makeLatheProfile([
            [0, L.baseH - 0.004 * S],
            [L.rBase * 0.68, L.baseH - 0.004 * S],
            [L.rBase * 0.64, L.baseH + 0.008 * S],
            [0, L.baseH + 0.008 * S]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('star_plinth_velvet', velvetGeo, matVelvet)));
        velvetGeo.dispose();

        const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.82, L.baseH - 0.016 * S],
            [L.rBase * 0.89, L.baseH - 0.012 * S],
            [L.rBase * 0.89, L.baseH - 0.002 * S],
            [L.rBase * 0.82, L.baseH]
        ], 16));
        animGroup.add(makeMesh('star_plinth_trim_ring', plinthTrimGeo, matBrass));
        plinthTrimGeo.dispose();

        const plinthStudGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const st = makeMesh(`star_plinth_stud_${i + 1}`, plinthStudGeo, matBrass);
            st.position.set(Math.cos(a) * L.rBase * 0.93, 0.018 * S, Math.sin(a) * L.rBase * 0.93);
            animGroup.add(st);
        }
        plinthStudGeo.dispose();
    } else {
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase, 0],
            [L.rBase * 0.94, 0.016 * S],
            [L.rBase * 0.62, L.baseH],
            [0, L.baseH]
        ], 16));
        baseMesh = markNamedPart(makeMesh('star_base_plinth', footGeo, matBrass));
        animGroup.add(baseMesh);
        footGeo.dispose();
    }

    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.starCenterY, 0], {
            role: 'orbit_ring',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [-0.40, 0, 0.24] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, 0.0075 * S, 8, 32));
        ring1Geo.rotateX(Math.PI * 0.5);
        const ring1Mesh = markNamedPart(makeMesh('star_orbit_ring_1', ring1Geo, matOrbitRing, false));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.starCenterY, 0], {
            role: 'orbit_ring',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -10, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [0.46, 0, -0.22] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, 0.006 * S, 8, 36));
        ring2Geo.rotateX(Math.PI * 0.5);
        const ring2Mesh = markNamedPart(makeMesh('star_orbit_ring_2', ring2Geo, matOrbitRing, false));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const starletGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14);
        for (const [idx, host, rOrbit, ang] of [
            [1, ring1Offset, L.rRing1, 0.4],
            [2, ring1Offset, L.rRing1, Math.PI + 0.4],
            [3, ring2Offset, L.rRing2, 1.9]
        ]) {
            const orb = makeMesh(`star_orbit_starlet_${idx}`, starletGeo, matCore, false);
            orb.position.set(Math.cos(ang) * rOrbit, 0, Math.sin(ang) * rOrbit);
            orb.userData.allowFloat = true;
            host.add(orb);
        }
        starletGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.starCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([starBodyMesh, starPillowMesh], { name: 'col_star_body', type: 'sphere', parentNode: animGroup, layer: 'pickup' });
    if (baseMesh) {
        addAutoCollider(baseMesh, { name: 'col_star_base', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    }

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