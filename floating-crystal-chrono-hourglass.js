// Asset: floating_crystal_chrono_hourglass | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Grounded Chrono-Plinth + Floating Crystal Hourglass Core
export const meta = {
    id: 'floating_crystal_chrono_hourglass',
    name: 'Floating Crystal Chrono-Hourglass Powerup',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'time_powerup', 'floating_relic'],
    sceneTags: ['powerup', 'hourglass', 'chrono', 'crystal', 'time', 'pickup', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sandLevel: { type: 'number', group: 'proportion', default: 0.62, min: 0.25, max: 0.85, step: 0.05 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Chrono-Glass', values: { rarity: 'epic', accentColor: '', sandLevel: 0.62, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Time Shard', values: { rarity: 'rare', accentColor: '', sandLevel: 0.30, hasOrbitRings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Sovereign Hourglass', values: { rarity: 'legendary', accentColor: '', sandLevel: 0.85, hasOrbitRings: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Temporal Surge', values: { rarity: 'epic', accentColor: '#00E5FF', sandLevel: 0.55, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unbound Solar Glass', values: { rarity: 'legendary', accentColor: '#FF9E2C', sandLevel: 0.72, hasOrbitRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['chrono_speed_boots_pickup', 'arcane_shield_orb_powerup', 'crystalline_mana_surge_gem', 'gilded_hourglass_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sandLevel = clamp(options.sandLevel, 0.25, 0.85, 0.62);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, sandLevel, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { sand: '#00E5FF', metal: '#B8C4D0', stone: '#4B5565', trim: '#2E3A4D', gem: '#38BDF8' },
        epic: { sand: '#9D6BFF', metal: '#D4A24C', stone: '#3F4454', trim: '#2C2840', gem: '#00E5FF' },
        legendary: { sand: '#FF9E2C', metal: '#E6B84C', stone: '#463C38', trim: '#3A2824', gem: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.sand);
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        plinthH: 0.068 * S,
        rPlinth: 0.145 * S,
        rPlinthTop: 0.118 * S,
        hoverGap: 0.068 * S,
        bulbH: 0.255 * S,
        rBulb: 0.092 * S,
        rWaist: 0.020 * S,
        capH: 0.032 * S,
        rCap: 0.106 * S,
        coreCenterY: 0.068 * S + 0.068 * S + 0.1275 * S + 0.032 * S,
        rRing1: 0.160 * S,
        rRing2: 0.188 * S,
        ringTube: 0.0085 * S
    });

    const matStone = makeMat('mat_chrono_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_chrono_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.06, microKind: 'leather'
    });
    const matMetal = makeMat('mat_chrono_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingMetal = makeMat('mat_chrono_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_chrono_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matSand = makeMat('mat_chrono_sand', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGem = makeMat('mat_chrono_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.22,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const dialDecalMat = makeCanvasDecal('mat_chrono_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232836';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const isMajor = i % 3 === 0;
            const r0 = r * (isMajor ? 0.68 : 0.76);
            const r1 = r * 0.86;
            ctx.strokeStyle = isMajor ? coreHex : '#E6C27A';
            ctx.lineWidth = w * (isMajor ? 0.024 : 0.014);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.stroke();
        }

        ctx.fillStyle = '#E6C27A';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XII', cx, cy - r * 0.44, w * 0.24);
        ctx.fillText('VI', cx, cy + r * 0.44, w * 0.24);
    }, {
        size: 512, clipCircle: true, roughness: 0.42, metalness: 0.20,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.sand);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_chrono_stone) matByName.mat_chrono_stone.color.set(p.stone);
        if (matByName.mat_chrono_trim) matByName.mat_chrono_trim.color.set(p.trim);
        if (matByName.mat_chrono_metal) matByName.mat_chrono_metal.color.set(p.metal);
        if (matByName.mat_chrono_ring_metal) matByName.mat_chrono_ring_metal.color.set(p.metal);
        if (matByName.mat_chrono_sand) {
            matByName.mat_chrono_sand.color.set(cHex);
            setDayEmissive(matByName.mat_chrono_sand, cHex, 0.38);
            setNightEmissive(matByName.mat_chrono_sand, cHex, 1.45);
        }
        if (matByName.mat_chrono_gem) {
            matByName.mat_chrono_gem.color.set(gHex);
            setDayEmissive(matByName.mat_chrono_gem, gHex, 0.30);
            setNightEmissive(matByName.mat_chrono_gem, gHex, 1.35);
        }
        if (matByName.mat_chrono_dial_decal) {
            setDayEmissive(matByName.mat_chrono_dial_decal, cHex, 0.12);
            setNightEmissive(matByName.mat_chrono_dial_decal, cHex, 0.55);
        }
    });

    const markFloat = (mesh) => {
        mesh.userData.allowFloat = true;
        return mesh;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, 0.018 * S],
        [L.rPlinth * 0.90, 0.030 * S], [L.rPlinth * 0.86, 0.054 * S],
        [L.rPlinthTop, L.plinthH], [0, L.plinthH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('chrono_plinth_pedestal', plinthGeo, matStone));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.84, 0.032 * S], [L.rPlinth * 0.95, 0.036 * S],
        [L.rPlinth * 0.95, 0.052 * S], [L.rPlinth * 0.84, 0.056 * S]
    ], 16));
    animGroup.add(makeMesh('chrono_plinth_brass_rim', plinthRimGeo, matMetal));
    plinthRimGeo.dispose();

    const plinthInsetGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S], [L.rPlinthTop * 0.88, L.plinthH - 0.004 * S],
        [L.rPlinthTop * 0.88, L.plinthH + 0.006 * S], [0, L.plinthH + 0.006 * S]
    ], 16);
    const plinthCapMesh = makeMesh('chrono_plinth_dial_plate', plinthInsetGeo, matTrim);
    animGroup.add(plinthCapMesh);
    plinthInsetGeo.dispose();

    const dialSize = L.rPlinthTop * 1.56;
    mountSurfaceDecal('chrono_plinth_dial_face', plinthCapMesh, dialDecalMat, [dialSize, dialSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const emitterMesh = makeMesh('chrono_plinth_emitter_gem', emitterGeo, matGem, false);
    emitterMesh.position.set(0, L.plinthH + 0.012 * S, 0);
    emitterMesh.scale.set(1.0, 0.65, 1.0);
    animGroup.add(emitterMesh);
    emitterGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.048 * S, 0.006 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const claw = makeMesh(`chrono_plinth_claw_${i + 1}`, clawGeo, matMetal);
        claw.position.set(Math.cos(ang) * L.rPlinth * 0.90, 0.022 * S, Math.sin(ang) * L.rPlinth * 0.90);
        claw.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(claw);
    }
    clawGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-360, 360], z: [-20, 20] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 12,
            spinAxis: 'y',
            bobAmpMeters: 0.024 * S,
            bobHz: 0.85
        }
    });

    const halfBulbH = L.bulbH * 0.5;
    const evalGlassR = (yLocal) => {
        const u = Math.min(1, Math.abs(yLocal) / halfBulbH);
        const swell = Math.sin(u * Math.PI * 0.92);
        return L.rWaist + (L.rBulb - L.rWaist) * Math.pow(Math.max(0, swell), 0.75);
    };

    const glassPairs = [[0, -halfBulbH]];
    const glassSteps = 18;
    for (let i = 0; i <= glassSteps; i++) {
        const y = -halfBulbH + (i / glassSteps) * L.bulbH;
        glassPairs.push([evalGlassR(y), y]);
    }
    glassPairs.push([0, halfBulbH]);
    const glassGeo = makeLatheProfile(glassPairs, 20);
    corePivot.add(markNamedPart(markFloat(makeMesh('chrono_crystal_vessel', glassGeo, matGlass, false))));
    glassGeo.dispose();

    const upperBotY = 0.012 * S;
    const upperTopY = upperBotY + (halfBulbH - 0.024 * S) * sandLevel;
    const upperSandGeo = makeLatheProfile([
        [0, upperBotY],
        [Math.max(0.008 * S, evalGlassR(upperBotY) * 0.72), upperBotY + 0.006 * S],
        [evalGlassR((upperBotY + upperTopY) * 0.52) * 0.80, (upperBotY + upperTopY) * 0.52],
        [evalGlassR(upperTopY) * 0.80, upperTopY],
        [0, upperTopY - 0.006 * S]
    ], 16);
    corePivot.add(markNamedPart(markFloat(makeMesh('chrono_upper_sand', upperSandGeo, matSand, false))));
    upperSandGeo.dispose();

    const lowerRatio = clamp(1.05 - sandLevel, 0.20, 0.82, 0.43);
    const lowerBotY = -halfBulbH + 0.014 * S;
    const lowerTopY = lowerBotY + (halfBulbH - 0.028 * S) * lowerRatio;
    const lowerSandGeo = makeLatheProfile([
        [0, lowerBotY],
        [evalGlassR(lowerBotY + 0.008 * S) * 0.78, lowerBotY],
        [evalGlassR((lowerBotY + lowerTopY) * 0.45) * 0.82, (lowerBotY + lowerTopY) * 0.45],
        [evalGlassR(lowerTopY) * 0.45, lowerTopY - 0.010 * S],
        [0, lowerTopY]
    ], 16);
    corePivot.add(markNamedPart(markFloat(makeMesh('chrono_lower_sand', lowerSandGeo, matSand, false))));
    lowerSandGeo.dispose();

    const streamGeo = makeTaperedTube(
        [[0, upperBotY + 0.006 * S, 0], [0, 0, 0], [0, lowerTopY - 0.004 * S, 0]],
        [0.0055 * S, 0.0038 * S, 0.0060 * S],
        8, 8
    );
    corePivot.add(markFloat(makeMesh('chrono_sand_stream', streamGeo, matSand, false)));
    streamGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
    for (const [mi, mx, my, mz, ms] of [
        [1, 0.028, 0.048, 0.022, 1.0],
        [2, -0.026, -0.056, 0.018, 0.85],
        [3, 0.014, -0.040, -0.028, 0.75],
        [4, -0.018, 0.064, -0.020, 0.90]
    ]) {
        const mote = markFloat(makeMesh(`chrono_spark_mote_${mi}`, moteGeo, matGem, false));
        mote.position.set(mx * S, my * S, mz * S);
        mote.scale.setScalar(ms);
        corePivot.add(mote);
    }
    moteGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, halfBulbH - 0.008 * S], [L.rCap * 0.92, halfBulbH - 0.008 * S],
        [L.rCap, halfBulbH + 0.006 * S], [L.rCap, halfBulbH + L.capH * 0.65],
        [L.rCap * 0.78, halfBulbH + L.capH], [0, halfBulbH + L.capH]
    ], 12));
    corePivot.add(markNamedPart(markFloat(makeMesh('chrono_upper_cap', topCapGeo, matMetal))));
    topCapGeo.dispose();

    const botCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfBulbH - L.capH], [L.rCap * 0.78, -halfBulbH - L.capH],
        [L.rCap, -halfBulbH - L.capH * 0.65], [L.rCap, -halfBulbH - 0.006 * S],
        [L.rCap * 0.92, -halfBulbH + 0.008 * S], [0, -halfBulbH + 0.008 * S]
    ], 12));
    corePivot.add(markNamedPart(markFloat(makeMesh('chrono_lower_cap', botCapGeo, matMetal))));
    botCapGeo.dispose();

    const capTrimGeo = makeLatheProfile([
        [L.rCap * 0.76, halfBulbH + L.capH - 0.002 * S], [L.rCap * 0.84, halfBulbH + L.capH + 0.008 * S],
        [L.rCap * 0.56, halfBulbH + L.capH + 0.014 * S], [0, halfBulbH + L.capH + 0.014 * S]
    ], 12);
    corePivot.add(markFloat(makeMesh('chrono_upper_crown_collar', capTrimGeo, matTrim)));
    capTrimGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const topFinial = markNamedPart(markFloat(makeMesh('chrono_top_crystal_finial', finialGeo, matGem, false)));
    topFinial.position.set(0, halfBulbH + L.capH + 0.038 * S, 0);
    topFinial.scale.set(0.75, 1.35, 0.75);
    corePivot.add(topFinial);

    const botFinial = markFloat(makeMesh('chrono_lower_crystal_spike', finialGeo, matGem, false));
    botFinial.position.set(0, -halfBulbH - L.capH - 0.030 * S, 0);
    botFinial.scale.set(0.68, 1.25, 0.68);
    corePivot.add(botFinial);
    finialGeo.dispose();

    const waistCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWaist + 0.006 * S, -0.016 * S], [L.rWaist + 0.022 * S, -0.012 * S],
        [L.rWaist + 0.026 * S, 0], [L.rWaist + 0.022 * S, 0.012 * S],
        [L.rWaist + 0.006 * S, 0.016 * S]
    ], 14));
    corePivot.add(markFloat(makeMesh('chrono_waist_collar', waistCollarGeo, matMetal)));
    waistCollarGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = markFloat(makeMesh(`chrono_waist_gem_${i + 1}`, studGeo, matGem, false));
        stud.position.set(Math.cos(a) * (L.rWaist + 0.025 * S), 0, Math.sin(a) * (L.rWaist + 0.025 * S));
        corePivot.add(stud);
    }
    studGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const y = -halfBulbH - 0.008 * S + (k / 8) * (L.bulbH + 0.016 * S);
            const r = Math.max(evalGlassR(y) + 0.014 * S, L.rCap * 0.88 * (0.68 + 0.32 * Math.abs(y) / halfBulbH));
            ribPts.push([c * r, y, s * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.0085 * S, 14, 6, { profile: 'strap' });
        corePivot.add(markFloat(makeMesh(`chrono_cage_pillar_${i + 1}`, ribGeo, matMetal)));
        ribGeo.dispose();
    }

    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 20, spinAxis: 'y' }
        });
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.36, 0, -0.22] });
        const ring1Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing1, L.ringTube, 8, 28));
        ring1Geo.rotateX(Math.PI * 0.5);
        ring1Off.add(markNamedPart(markFloat(makeMesh('chrono_orbit_ring_inner', ring1Geo, matRingMetal))));
        ring1Geo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const sh = markFloat(makeMesh(`chrono_ring1_shard_${i + 1}`, shardGeo, matGem, false));
            sh.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            sh.scale.set(0.85, 1.35, 0.85);
            ring1Off.add(sh);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -14, spinAxis: 'y' }
        });
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_tilt_offset', { rot: [-0.42, 0.35, 0.28] });
        const ring2Geo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing2, L.ringTube * 0.82, 8, 32));
        ring2Geo.rotateX(Math.PI * 0.5);
        ring2Off.add(markNamedPart(markFloat(makeMesh('chrono_orbit_ring_outer', ring2Geo, matRingMetal))));
        ring2Geo.dispose();

        const tickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.022 * S, 0.003 * S, 1, 2.2));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const tick = markFloat(makeMesh(`chrono_ring2_tick_${i + 1}`, tickGeo, matMetal));
            tick.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            tick.rotation.y = -a;
            ring2Off.add(tick);
        }
        tickGeo.dispose();
        shardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chrono_hourglass', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}