// Asset: true_sight_gem | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Faceted mystical all-seeing eye crystal cradled in a gilded claw plinth with orbiting astrolabe sight rings.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'true_sight_gem',
    name: 'True Sight Gem',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'vision_relic', 'true_sight_aura'],
    sceneTags: ['gem', 'crystal', 'relic', 'eye', 'true_sight', 'powerup', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasCrownClaws: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'True Sight Relic',
            values: { rarity: 'legendary', accentColor: '', gemHeight: 1.0, hasOrbitRings: true, hasCrownClaws: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Sight Shard',
            values: { rarity: 'rare', accentColor: '', gemHeight: 0.82, hasOrbitRings: false, hasCrownClaws: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Oracle Prism',
            values: { rarity: 'legendary', accentColor: '', gemHeight: 1.24, hasOrbitRings: true, hasCrownClaws: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'All-Seeing Night Pulse',
            values: { rarity: 'epic', accentColor: '#00E5FF', gemHeight: 1.06, hasOrbitRings: true, hasCrownClaws: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unbound Crystal Core',
            values: { rarity: 'epic', accentColor: '#FF3B6B', gemHeight: 1.12, hasOrbitRings: false, hasCrownClaws: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sentry_ward_totem', 'arcane_rune_pedestal', 'golden_elixir_flask', 'invisibility_cloak_clasp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemHeight = clamp(options.gemHeight, 0.82, 1.24, 1.0);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasCrownClaws = options.hasCrownClaws !== undefined ? Boolean(options.hasCrownClaws) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemHeight, hasOrbitRings, hasCrownClaws, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { core: '#00D8FF', glass: '#B5F3FF', brass: '#9AA8B8', velvet: '#1F3A5F', stone: '#4B5563' },
        epic: { core: '#A855F7', glass: '#E5C6FF', brass: '#C9A24D', velvet: '#3B1E54', stone: '#484554' },
        legendary: { core: '#10E88A', glass: '#BDFCE0', brass: '#D9A74A', velvet: '#1E3F35', stone: '#3E464E' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);

    const gemHVal = 0.255 * S * gemHeight;
    const rGemMaxVal = 0.106 * S;
    const plinthHVal = 0.088 * S;
    const colletHVal = 0.044 * S;
    const rRing1Val = Math.max(rGemMaxVal + 0.056 * S, gemHVal * 0.52 + 0.032 * S);
    const rRing2Val = rRing1Val + 0.028 * S;
    const coreYVal = Math.max(plinthHVal + colletHVal + gemHVal * 0.44, rRing2Val * 0.62 + 0.045 * S);

    const L = strictLayout({
        S,
        gemHeight,
        plinthH: plinthHVal,
        rPlinthBot: 0.146 * S,
        rPlinthTop: 0.118 * S,
        rVelvet: 0.086 * S,
        colletH: colletHVal,
        rColletBot: 0.068 * S,
        rColletTop: 0.056 * S,
        gemH: gemHVal,
        rGemMax: rGemMaxVal,
        rCoreMax: rGemMaxVal * 0.74,
        coreY: coreYVal,
        rRing1: rRing1Val,
        rRing2: rRing2Val,
        plaqueW: 0.062 * S,
        plaqueH: 0.048 * S,
        plaqueD: 0.014 * S
    });

    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_velvet_cushion', 'cloth_accent', {
        color: pal.velvet, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_relic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingBrass = makeMat('mat_ring_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matPupil = makeMat('mat_pupil_obsidian', 'primary_surface', {
        color: '#14181F', roughness: 0.12, metalness: 0.24
    });
    const matGemCore = makeMat('mat_gem_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.50 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matEyeGlint = makeMat('mat_eye_glint', 'emissive_core', {
        color: '#FFFDF5', roughness: 0.08, metalness: 0.04,
        emissive: '#FFFDF5', emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: '#FFFDF5', dayEmissiveIntensity: 0.65,
        nightEmissive: '#FFFDF5', nightEmissiveIntensity: 1.65
    });
    const matGemCrystal = makeMat('mat_gem_crystal', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plinth_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#1B222C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx - rOut * 0.62, cy);
        ctx.quadraticCurveTo(cx, cy - rOut * 0.48, cx + rOut * 0.62, cy);
        ctx.quadraticCurveTo(cx, cy + rOut * 0.48, cx - rOut * 0.62, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#14181F';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOut * 0.07, rOut * 0.19, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.18,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_velvet_cushion) matByName.mat_velvet_cushion.color.set(p.velvet);
        if (matByName.mat_relic_brass) matByName.mat_relic_brass.color.set(p.brass);
        if (matByName.mat_ring_brass) matByName.mat_ring_brass.color.set(p.brass);
        if (matByName.mat_gem_crystal) matByName.mat_gem_crystal.color.set(p.glass);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(g);
            setDayEmissive(matByName.mat_gem_core, g, 0.45);
            setNightEmissive(matByName.mat_gem_core, g, 1.50);
        }
        if (matByName.mat_plinth_rune_decal) {
            setDayEmissive(matByName.mat_plinth_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_plinth_rune_decal, g, 0.95);
        }
    });

    // --- 1. Grounded Octagonal Relic Plinth & Cradle ---
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.34],
        [L.rPlinthBot * 0.90, L.plinthH * 0.48],
        [L.rPlinthTop * 1.04, L.plinthH * 0.86],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthTop * 0.84, L.plinthH - 0.004 * S],
        [L.rPlinthTop * 1.08, L.plinthH - 0.004 * S],
        [L.rPlinthTop * 1.08, L.plinthH + 0.012 * S],
        [L.rPlinthTop * 0.84, L.plinthH + 0.012 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('plinth_brass_rim', plinthRimGeo, matBrass)));
    plinthRimGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthH],
        [L.rVelvet, L.plinthH],
        [L.rVelvet * 0.92, L.plinthH + 0.018 * S],
        [0, L.plinthH + 0.022 * S]
    ], 16);
    animGroup.add(makeMesh('plinth_velvet_seat', velvetGeo, matVelvet));
    velvetGeo.dispose();

    const colletTopY = L.coreY - L.gemH * 0.38;
    const colletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH + 0.012 * S],
        [L.rColletBot, L.plinthH + 0.012 * S],
        [L.rColletBot * 0.72, L.plinthH + (colletTopY - L.plinthH) * 0.45],
        [L.rColletTop, colletTopY],
        [L.rColletTop * 0.78, colletTopY],
        [0, colletTopY - 0.014 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('plinth_collet_cup', colletGeo, matBrass)));
    colletGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, 2.35));
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matBrass);
        foot.position.set(c * (L.rPlinthBot * 0.94), 0.018 * S, s * (L.rPlinthBot * 0.94));
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);

        const rivet = makeMesh(`claw_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(c * (L.rPlinthTop * 1.03), L.plinthH + 0.006 * S, s * (L.rPlinthTop * 1.03));
        animGroup.add(rivet);
    }
    footGeo.dispose();
    rivetGeo.dispose();

    // Front unobstructed emblem plaque + circular true-sight decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.005 * S, 2, 2.4));
    const frontPlaque = makeMesh('plinth_front_plaque', plaqueGeo, matBrass);
    frontPlaque.position.set(0, L.plinthH * 0.52, L.rPlinthBot * 0.88);
    animGroup.add(markNamedPart(frontPlaque));
    plaqueGeo.dispose();

    const decalD = Math.min(L.plaqueW, L.plaqueH) * 0.86;
    mountSurfaceDecal('plinth_front_crest', frontPlaque, matPlaqueDecal, [decalD, decalD], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Rear ornate counterweight crest for back_34 polish
    const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.82, L.plaqueH * 0.82, L.plaqueD, 0.005 * S, 2, 2.4));
    const rearPlaque = makeMesh('plinth_rear_crest', rearPlaqueGeo, matBrass);
    rearPlaque.position.set(0, L.plinthH * 0.52, -L.rPlinthBot * 0.88);
    animGroup.add(rearPlaque);
    rearPlaqueGeo.dispose();

    // --- 2. Curved Gilded Claws Embracing the Gem (Evaluated Strictly Outside Crystal Profile) ---
    const evalCrystalR = (y) => {
        const yBot = L.coreY - L.gemH * 0.50;
        const yTop = L.coreY + L.gemH * 0.50;
        const u = Math.max(0, Math.min(1, (y - yBot) / Math.max(0.001, yTop - yBot)));
        if (u < 0.45) return L.rGemMax * (u / 0.45);
        return L.rGemMax * ((1 - u) / 0.55);
    };

    const clawTopY = hasCrownClaws ? L.coreY + L.gemH * 0.24 : L.coreY - L.gemH * 0.04;
    const clawTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.011 * S, 0.008 * S], [0, 0.032 * S]
    ], 6)));

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const pts = [];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const y = L.plinthH + 0.004 * S + t * (clawTopY - (L.plinthH + 0.004 * S));
            const rBase = L.rPlinthTop * 0.94 * (1 - t) + (evalCrystalR(y) + 0.014 * S) * t;
            const rSafe = Math.max(rBase, evalCrystalR(y) + 0.012 * S);
            pts.push([c * rSafe, y, s * rSafe]);
        }
        const clawGeo = makeTaperedTube(pts, [0.011 * S, 0.009 * S, 0.0065 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(markNamedPart(makeMesh(`gem_claw_${i + 1}`, clawGeo, matBrass)));
        clawGeo.dispose();

        if (hasCrownClaws) {
            const endPt = pts[pts.length - 1];
            const tip = makeMesh(`claw_tip_${i + 1}`, clawTipGeo, matBrass);
            tip.position.set(endPt[0], endPt[1] - 0.004 * S, endPt[2]);
            tip.rotation.y = -ang;
            animGroup.add(tip);
        }
    }
    clawTipGeo.dispose();

    // --- 3. Hero Faceted True Sight Crystal & All-Seeing Eye Core (`core_pivot`) ---
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    });

    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.gemH * 0.50],
        [L.rGemMax * 0.62, -L.gemH * 0.28],
        [L.rGemMax, -L.gemH * 0.05],
        [L.rGemMax * 0.94, L.gemH * 0.14],
        [L.rGemMax * 0.52, L.gemH * 0.36],
        [0, L.gemH * 0.50]
    ], 8)));
    const outerCrystalMesh = makeMesh('gem_outer_crystal', outerCrystalGeo, matGemCrystal, false);
    corePivot.add(markNamedPart(outerCrystalMesh));
    outerCrystalGeo.dispose();

    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.gemH * 0.35],
        [L.rCoreMax * 0.72, -L.gemH * 0.18],
        [L.rCoreMax, -L.gemH * 0.02],
        [L.rCoreMax * 0.76, L.gemH * 0.22],
        [0, L.gemH * 0.35]
    ], 8)));
    corePivot.add(markNamedPart(makeMesh('gem_inner_core', innerCoreGeo, matGemCore, false)));
    innerCoreGeo.dispose();

    // Dual-sided All-Seeing Eye motif inside crystal (front +Z and back -Z)
    const eyeW = L.rCoreMax * 0.86;
    const eyeH = L.gemH * 0.15;
    const irisPts = [];
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        const ex = Math.cos(a) * eyeW;
        const ey = Math.sin(a) * eyeH * (0.65 + 0.35 * Math.abs(Math.sin(a)));
        irisPts.push([ex, ey, 0]);
    }
    const irisRingGeo = makeTaperedTube(irisPts, 0.0065 * S, 18, 6, { closed: true, profile: 'round' });
    const pupilPts = [
        [0, eyeH * 0.88],
        [eyeW * 0.24, 0],
        [0, -eyeH * 0.88],
        [-eyeW * 0.24, 0]
    ];
    const pupilGeo = makeBeveledExtrude(pupilPts, 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
    const glintGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const zFace = sgn * (L.rCoreMax * 0.82);
        const irisMesh = makeMesh(`gem_eye_iris_${sideTag}`, irisRingGeo, matBrass, false);
        irisMesh.position.set(0, 0, zFace);
        corePivot.add(markNamedPart(irisMesh));

        const pupilMesh = makeMesh(`gem_eye_pupil_${sideTag}`, pupilGeo, matPupil, false);
        pupilMesh.position.set(0, 0, zFace + sgn * 0.003 * S);
        corePivot.add(pupilMesh);

        const glintMesh = makeMesh(`gem_eye_glint_${sideTag}`, glintGeo, matEyeGlint, false);
        glintMesh.position.set(sgn * eyeW * 0.18, eyeH * 0.32, zFace + sgn * 0.009 * S);
        corePivot.add(glintMesh);
    }
    irisRingGeo.dispose();
    pupilGeo.dispose();
    glintGeo.dispose();

    if (hasCrownClaws) {
        const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.gemH * 0.44],
            [0.024 * S, L.gemH * 0.46],
            [0.014 * S, L.gemH * 0.54],
            [0, L.gemH * 0.58]
        ], 8));
        corePivot.add(markNamedPart(makeMesh('gem_crown_finial', crownCapGeo, matBrass)));
        crownCapGeo.dispose();
    }

    // --- 4. Orbiting True-Sight Astrolabe Rings (`ring_1_pivot`, `ring_2_pivot`) ---
    if (hasOrbitRings) {
        const makeOrbitRingGeo = (radius, tubeR) => {
            const pts = [];
            for (let k = 0; k < 28; k++) {
                const a = (k / 28) * Math.PI * 2;
                pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
            }
            return makeTaperedTube(pts, tubeR, 28, 6, { closed: true, profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] });
        };

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.22] });

        const ring1Geo = makeOrbitRingGeo(L.rRing1, 0.0055 * S);
        const ring1Mesh = makeMesh('orbit_ring_1', ring1Geo, matRingBrass, false);
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(markNamedPart(ring1Mesh));
        ring1Geo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const pip = makeMesh(`ring1_pip_${i + 1}`, pipGeo, matGemCore, false);
            pip.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            pip.userData.allowFloat = true;
            ring1Off.add(pip);
        }
        pipGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -11, spinAxis: 'y' }
        });
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.44, 0.52, -0.28] });

        const ring2Geo = makeOrbitRingGeo(L.rRing2, 0.0048 * S);
        const ring2Mesh = makeMesh('orbit_ring_2', ring2Geo, matRingBrass, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(markNamedPart(ring2Mesh));
        ring2Geo.dispose();

        const vanePts = [
            [0, 0.018 * S],
            [0.026 * S, 0],
            [0, -0.018 * S],
            [-0.008 * S, 0]
        ];
        const vaneGeo = makeBeveledExtrude(vanePts, 0.006 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 });
        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI;
            const vane = makeMesh(`ring2_vane_${i + 1}`, vaneGeo, matRingBrass, false);
            vane.position.set(Math.cos(a) * (L.rRing2 + 0.006 * S), 0, Math.sin(a) * (L.rRing2 + 0.006 * S));
            vane.rotation.y = -a;
            vane.userData.allowFloat = true;
            ring2Off.add(vane);
        }
        vaneGeo.dispose();
    }

    // --- 5. Standard Pickup Socket & Analytical Physics Collider ---
    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_true_sight_gem', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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