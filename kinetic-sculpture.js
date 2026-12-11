// Asset: kinetic_sculpture | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Orbital gyroscopic kinetic sculpture with articulated gimbal rings, satellite counterweights, and magnetic core.

export const meta = {
    id: 'kinetic_sculpture',
    name: 'Orbital Kinetic Sculpture',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'kinetic_art'],
    sceneTags: ['abstract', 'kinetic', 'sculpture', 'gyroscope', 'orbital', 'gallery', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gallery_brass', options: ['gallery_brass', 'obsidian_cobalt', 'alabaster_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringThickness: { type: 'number', group: 'proportion', default: 0.042, min: 0.032, max: 0.056, step: 0.006 },
        orbitCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOuterGimbal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gallery Brass Gyro', values: { colorway: 'gallery_brass', accentColor: '', ringThickness: 0.042, orbitCount: 3, hasOuterGimbal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Alabaster', values: { colorway: 'alabaster_rose', accentColor: '', ringThickness: 0.032, orbitCount: 2, hasOuterGimbal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Monumental Gyro', values: { colorway: 'gallery_brass', accentColor: '#FF9E2C', ringThickness: 0.056, orbitCount: 4, hasOuterGimbal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Obsidian Night Glow', values: { colorway: 'obsidian_cobalt', accentColor: '#00E5FF', ringThickness: 0.042, orbitCount: 4, hasOuterGimbal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Cradle Cobalt', values: { colorway: 'obsidian_cobalt', accentColor: '#FF3B6B', ringThickness: 0.048, orbitCount: 3, hasOuterGimbal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mobius_ribbon_monolith', 'pendulum_wave_desktop', 'magnetic_levitation_orb', 'museum_pedestal_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gallery_brass', 'obsidian_cobalt', 'alabaster_rose'], 'gallery_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringThickness = clamp(options.ringThickness, 0.032, 0.056, 0.042);
    const orbitCount = clampInt(options.orbitCount, 2, 4, 3);
    const hasOuterGimbal = options.hasOuterGimbal !== undefined ? Boolean(options.hasOuterGimbal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ringThickness, orbitCount, hasOuterGimbal, nightMode, scale: S });

    const PALETTES = {
        gallery_brass: { stone: '#323740', trim: '#23272E', frame: '#EDE6DB', metal: '#D4A24C', darkMetal: '#3A414A', glass: '#B8E4F8', glow: '#FF9E2C' },
        obsidian_cobalt: { stone: '#22262E', trim: '#181B22', frame: '#CBD5E1', metal: '#2F6FD6', darkMetal: '#343C48', glass: '#8FD3F4', glow: '#00E5FF' },
        alabaster_rose: { stone: '#D8CFC4', trim: '#7A7269', frame: '#F7F2EA', metal: '#C97B6B', darkMetal: '#4D4642', glass: '#FCE4EC', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.gallery_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rInner = 0.285 * S;
    const rOuter = 0.395 * S;
    const ringThick = ringThickness * S;
    const rCradle = (hasOuterGimbal ? rOuter : rInner) + 0.072 * S;
    const plinthH = 0.155 * S;
    const deckH = 0.036 * S;
    const yokeHubY = plinthH + deckH + 0.14 * S;
    const centerY = yokeHubY + rCradle + 0.035 * S;

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.58 * S,
        deckW: 0.62 * S,
        deckH,
        deckD: 0.48 * S,
        yokeHubY,
        centerY,
        rInner,
        rOuter,
        rCradle,
        ringThick,
        rCore: 0.115 * S,
        rOrb: 0.044 * S,
        orbitCount,
        hasOuterGimbal
    });

    const matStone = makeMat('mat_sculpture_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matTrim = makeMat('mat_sculpture_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.05, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_sculpture_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.16, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_sculpture_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial'
    });
    const matDarkMetal = makeMat('mat_sculpture_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial'
    });
    const matGlass = makeMat('mat_sculpture_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, hdrClearcoat: 0.90
    });
    const matGlow = makeMat('mat_sculpture_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gallery_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sculpture_stone) matByName.mat_sculpture_stone.color.set(p.stone);
        if (matByName.mat_sculpture_trim) matByName.mat_sculpture_trim.color.set(p.trim);
        if (matByName.mat_sculpture_frame) matByName.mat_sculpture_frame.color.set(p.frame);
        if (matByName.mat_sculpture_metal) matByName.mat_sculpture_metal.color.set(p.metal);
        if (matByName.mat_sculpture_dark_metal) matByName.mat_sculpture_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_sculpture_glass) matByName.mat_sculpture_glass.color.set(p.glass);
        if (matByName.mat_sculpture_glow) {
            matByName.mat_sculpture_glow.color.set(g);
            setDayEmissive(matByName.mat_sculpture_glow, g, 0.32);
            setNightEmissive(matByName.mat_sculpture_glow, g, 1.45);
        }
    });

    // ---- 1. Tiered Gallery Plinth, Plaque & Rear Inspection Plate ----
    const plinthBase = markNamedPart(makeMesh(
        'sculpture_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5 + 0.014 * S, 0);
    animGroup.add(plinthBase);

    const footGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.plinthW * 0.38), 0.016 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthDeck = markNamedPart(makeMesh(
        'sculpture_plinth_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.014 * S, 2, 2.5),
        matFrame
    ));
    plinthDeck.position.set(0, L.plinthH + 0.014 * S + L.deckH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthDeck);

    const plaqueBezel = markNamedPart(makeMesh(
        'sculpture_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, 2.5),
        matDarkMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_sculpture_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.beginPath();
        ctx2d.arc(62, h * 0.5, 28, 0, Math.PI * 2);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(62, h * 0.5, 12, 0, Math.PI * 2);
        ctx2d.fillStyle = glowHex;
        ctx2d.fill();
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('ORBITAL KINETIC', 112, h * 0.46, w - 136);
        ctx2d.fillStyle = '#9BA7B8';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('SERIES 07  //  GYRO HARMONIC', 112, h * 0.74, w - 136);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('sculpture_plaque_face', plaqueBezel, matPlaque, [0.275 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = makeMesh(
        'sculpture_rear_plate',
        makeRecessedPanel(0.30 * S, 0.088 * S, 0.032 * S, 0.022 * S, 0.018 * S, 0.006 * S),
        matDarkMetal
    );
    rearPlate.rotation.y = Math.PI;
    mountOnBounds(rearPlate, plinthBase, '-z', 0.010 * S, [0, 0, 0], animGroup);

    const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`plinth_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(sx * 0.115 * S, plinthBase.position.y, -(L.plinthD * 0.5 + 0.014 * S));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // ---- 2. Pedestal Column, Twin Cradle Arms & Trunnion Bearings ----
    const colBaseY = L.plinthH + 0.014 * S + L.deckH - 0.018 * S;
    const colH = L.yokeHubY - colBaseY + 0.02 * S;
    const columnGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.140 * S, colH * 0.16],
        [0.092 * S, colH * 0.34],
        [0.072 * S, colH * 0.72],
        [0.108 * S, colH * 0.90],
        [0.098 * S, colH],
        [0, colH]
    ], lodSeg(24, 16), null, 35);
    const columnMesh = markNamedPart(makeMesh('sculpture_pedestal_column', columnGeo, matDarkMetal));
    columnMesh.position.set(0, colBaseY, 0);
    animGroup.add(columnMesh);

    const yokeHub = markNamedPart(makeMesh(
        'sculpture_yoke_hub',
        makeRoundedBox(0.22 * S, 0.092 * S, 0.14 * S, 0.024 * S, 3, 2.5),
        matFrame
    ));
    yokeHub.position.set(0, L.yokeHubY, 0);
    animGroup.add(yokeHub);

    const trunnionCapGeo = makeLatheProfile([
        [0, -0.028 * S],
        [0.048 * S, -0.028 * S],
        [0.052 * S, -0.010 * S],
        [0.044 * S, 0.022 * S],
        [0.032 * S, 0.034 * S],
        [0, 0.034 * S]
    ], lodSeg(18, 12), null, 32);

    const studGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armPts = [];
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = -Math.PI * 0.5 + t * Math.PI * 0.5;
            const px = sx * (0.06 * S * (1 - t) + Math.cos(ang) * L.rCradle);
            const py = L.centerY + Math.sin(ang) * (L.centerY - L.yokeHubY);
            armPts.push([px, py, 0]);
        }
        const armGeo = makeTaperedTube(armPts, [0.036 * S, 0.030 * S, 0.026 * S], lodSeg(20, 14), 10, {
            profile: 'strap', aspect: 1.65, widthHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(`cradle_arm_${tag}`, armGeo, matFrame)));

        const trunnion = markNamedPart(makeMesh(`trunnion_housing_${tag}`, trunnionCapGeo, matDarkMetal));
        trunnion.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        trunnion.position.set(sx * L.rCradle, L.centerY, 0);
        animGroup.add(trunnion);

        const capBadge = makeMesh(`trunnion_cap_${tag}`, new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.016 * S, 12), matMetal);
        capBadge.rotation.z = Math.PI * 0.5;
        capBadge.position.set(sx * (L.rCradle + 0.034 * S), L.centerY, 0);
        animGroup.add(capBadge);

        for (const sz of [-1, 1]) {
            const rivet = makeMesh(`cradle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, studGeo, matMetal);
            rivet.position.set(sx * 0.072 * S, L.yokeHubY, sz * 0.066 * S);
            animGroup.add(rivet);
        }
    }
    trunnionCapGeo.dispose();
    studGeo.dispose();

    // Subtle asymmetric harmonic index pointer on +X cradle shoulder
    const indexBracket = makeMesh(
        'sculpture_index_bracket',
        makeRoundedBox(0.068 * S, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.4),
        matMetal
    );
    indexBracket.position.set(L.rCradle + 0.044 * S, L.centerY + 0.056 * S, 0);
    indexBracket.rotation.z = 0.35;
    const indexNeedle = makeMesh(
        'sculpture_index_needle',
        makeLatheProfile([[0, 0], [0.018 * S, 0], [0.012 * S, 0.07 * S], [0, 0.11 * S]], 10),
        matMetal
    );
    indexNeedle.position.set(L.rCradle + 0.062 * S, L.centerY + 0.064 * S, 0);
    indexNeedle.rotation.z = -0.22;
    animGroup.add(indexBracket, indexNeedle);

    // ---- 3. Articulated Kinetic Gimbal Rings & Satellite Counterweights ----
    const ringSeg = lodSeg(36, 24);
    const tubeSeg = lodSeg(12, 8);
    let innerParent = animGroup;
    let innerLocalPos = [0, L.centerY, 0];

    if (L.hasOuterGimbal) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.centerY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 8, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));

        const outerRingGeo = new THREE.TorusGeometry(L.rOuter, L.ringThick * 0.56, tubeSeg, ringSeg);
        ring1Pivot.add(markNamedPart(makeMesh('outer_gimbal_ring', outerRingGeo, matMetal)));
        outerRingGeo.dispose();

        const axlePinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.092 * S, 10);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`outer_trunnion_pin_${sx > 0 ? 'l' : 'r'}`, axlePinGeo, matDarkMetal);
            pin.rotation.z = Math.PI * 0.5;
            pin.position.set(sx * (L.rOuter + 0.034 * S), 0, 0);
            ring1Pivot.add(pin);
        }
        axlePinGeo.dispose();

        const bossGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.056 * S, 12);
        for (const sy of [-1, 1]) {
            const boss = makeMesh(`outer_gimbal_boss_${sy > 0 ? 't' : 'b'}`, bossGeo, matDarkMetal);
            boss.position.set(0, sy * L.rOuter, 0);
            ring1Pivot.add(boss);
        }
        bossGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.020 * S, 0.032 * S],
            [0.030 * S, 0.062 * S], [0.014 * S, 0.095 * S], [0, 0.145 * S]
        ], 14);
        const topFinial = markNamedPart(makeMesh('outer_gimbal_finial', finialGeo, matMetal));
        topFinial.position.set(0, L.rOuter + 0.018 * S, 0);
        ring1Pivot.add(topFinial);

        const plumbGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.028 * S, -0.042 * S], [0, -0.088 * S]
        ], 14);
        const botPlumb = makeMesh('outer_gimbal_plumb', plumbGeo, matMetal);
        botPlumb.position.set(0, -(L.rOuter + 0.016 * S), 0);
        ring1Pivot.add(botPlumb);

        innerParent = ring1Pivot;
        innerLocalPos = [0, 0, 0];
    }

    const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', innerParent, innerLocalPos, {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerRingGeo = new THREE.TorusGeometry(L.rInner, L.ringThick * 0.48, tubeSeg, ringSeg);
    ring2Pivot.add(markNamedPart(makeMesh('inner_kinetic_ring', innerRingGeo, matFrame)));
    innerRingGeo.dispose();

    const innerAxleLen = L.hasOuterGimbal ? (L.rOuter - L.rInner + 0.036 * S) : 0.092 * S;
    const innerAxleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, innerAxleLen, 10);
    if (L.hasOuterGimbal) {
        for (const sy of [-1, 1]) {
            const innerPin = makeMesh(`inner_gimbal_pin_${sy > 0 ? 't' : 'b'}`, innerAxleGeo, matMetal);
            innerPin.position.set(0, sy * (L.rInner + (L.rOuter - L.rInner) * 0.5), 0);
            ring2Pivot.add(innerPin);
        }
    } else {
        for (const sx of [-1, 1]) {
            const cradlePin = makeMesh(`inner_cradle_pin_${sx > 0 ? 'l' : 'r'}`, innerAxleGeo, matDarkMetal);
            cradlePin.rotation.z = Math.PI * 0.5;
            cradlePin.position.set(sx * (L.rInner + 0.034 * S), 0, 0);
            ring2Pivot.add(cradlePin);
        }
    }
    innerAxleGeo.dispose();

    // Sculpted S-wave kinetic ribbon arcing inside inner ring
    const ribbonPts = [];
    for (let i = 0; i <= 12; i++) {
        const u = i / 12;
        const ang = -Math.PI * 0.46 + u * Math.PI * 0.92;
        const rx = Math.sin(ang) * (L.rInner - 0.012 * S);
        const ry = Math.cos(ang) * (L.rInner - 0.012 * S);
        const rz = Math.sin(u * Math.PI * 2) * 0.068 * S;
        ribbonPts.push([rx, ry, rz]);
    }
    const ribbonGeo = makeTaperedTube(ribbonPts, [0.012 * S, 0.022 * S, 0.012 * S], lodSeg(22, 14), 8, {
        profile: 'ribbon', aspect: 1.9, normalHint: [0, 0, 1]
    });
    ring2Pivot.add(makeMesh('kinetic_wave_ribbon', ribbonGeo, matMetal));

    // Twin magnetic emitter cones inside inner ring facing the levitating core
    const coneGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.016 * S, 0.044 * S], [0.008 * S, 0.062 * S], [0, 0.064 * S]
    ], 12);
    for (const sy of [-1, 1]) {
        const pole = makeMesh(`magnetic_pole_${sy > 0 ? 't' : 'b'}`, coneGeo, matDarkMetal);
        pole.position.set(0, sy * (L.rInner - 0.012 * S), 0);
        if (sy > 0) pole.rotation.z = Math.PI;
        ring2Pivot.add(pole);
    }
    coneGeo.dispose();

    // Orbiting satellite counterweights mounted around inner ring (driven by orbitCount knob)
    const orbGeo = new THREE.SphereGeometry(L.rOrb, 14, 12);
    const orbCollarGeo = new THREE.TorusGeometry(L.rOrb * 1.12, 0.008 * S, 8, 18);
    const spokeGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.088 * S, 8);
    for (let i = 0; i < L.orbitCount; i++) {
        const theta = (i / L.orbitCount) * Math.PI * 2 + Math.PI * 0.25;
        const dirX = Math.cos(theta);
        const dirY = Math.sin(theta);
        const orbDist = L.rInner + 0.042 * S;
        const spokeDist = L.rInner + 0.012 * S;

        const spoke = makeMesh(`orbit_spoke_${i + 1}`, spokeGeo, matDarkMetal);
        spoke.position.set(dirX * spokeDist, dirY * spokeDist, 0);
        spoke.rotation.z = theta - Math.PI * 0.5;
        ring2Pivot.add(spoke);

        const orb = markNamedPart(makeMesh(`orb_${i + 1}`, orbGeo, i % 2 === 0 ? matMetal : matFrame));
        orb.position.set(dirX * orbDist, dirY * orbDist, 0);
        ring2Pivot.add(orb);

        const collar = makeMesh(`orb_collar_${i + 1}`, orbCollarGeo, matDarkMetal);
        collar.position.set(dirX * orbDist, dirY * orbDist, 0);
        collar.rotation.set(Math.PI * 0.5, 0, theta);
        ring2Pivot.add(collar);
    }
    orbGeo.dispose();
    orbCollarGeo.dispose();
    spokeGeo.dispose();

    // ---- 4. Levitating Central Kinetic Core ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ring2Pivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    }));

    const corePrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0)));
    const corePrism = makeMesh('core_faceted_prism', corePrismGeo, matMetal);
    corePrism.userData.allowFloat = true;

    const coreHeartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.42, 0)));
    const coreHeart = makeMesh('core_emissive_heart', coreHeartGeo, matGlow, false);
    coreHeart.rotation.y = Math.PI * 0.25;
    coreHeart.userData.allowFloat = true;

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 0.96, 0.013 * S, 8, 24);
    const coreBand = makeMesh('core_equator_band', coreBandGeo, matDarkMetal);
    coreBand.rotation.x = Math.PI * 0.5;
    coreBand.userData.allowFloat = true;
    coreBandGeo.dispose();

    const coreGlassGeo = new THREE.SphereGeometry(L.rCore * 1.12, 20, 16);
    const coreGlass = makeMesh('core_glass_shell', coreGlassGeo, matGlass, false);
    coreGlass.userData.allowFloat = true;
    coreGlassGeo.dispose();

    corePivot.add(corePrism, coreHeart, coreBand, coreGlass);

    // ---- 5. Standard Sockets & Analytical Colliders ----
    const topCrownY = L.centerY + (L.hasOuterGimbal ? L.rOuter + 0.16 * S : L.rInner + 0.12 * S);
    addSocket('label_anchor', animGroup, [0, topCrownY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthBase, plinthDeck], { name: 'col_sculpture_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_sculpture_envelope', type: 'box', parentNode: animGroup, layer: 'prop' });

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