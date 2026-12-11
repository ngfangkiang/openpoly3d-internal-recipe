// Asset: river_crab_creature | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Armored River Crab Creature with 6 Articulated Walking Legs & Asymmetric Crusher/Cutter Claws
// Rig: quadruped_creature (multiped arthropod) | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'river_crab_creature',
    name: 'River Crab Creature',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_wildlife', 'pincer_snap', 'multiped_walk'],
    sceneTags: ['crab', 'river', 'crustacean', 'wildlife', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_river', options: ['vermilion_river', 'jade_moss', 'cobalt_tide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carapaceWidth: { type: 'number', group: 'proportion', default: 0.42, min: 0.36, max: 0.50, step: 0.02 },
        clawScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.30, step: 0.05 },
        shellCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion Crab', values: { colorway: 'vermilion_river', accentColor: '', carapaceWidth: 0.42, clawScale: 1.0, shellCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pebble Crab', values: { colorway: 'vermilion_river', accentColor: '', carapaceWidth: 0.36, clawScale: 0.85, shellCrest: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Elder Moss Crab', values: { colorway: 'jade_moss', accentColor: '', carapaceWidth: 0.50, clawScale: 1.25, shellCrest: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Tideglow Crab', values: { colorway: 'cobalt_tide', accentColor: '#00E5FF', carapaceWidth: 0.44, clawScale: 1.05, shellCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Jade', values: { colorway: 'jade_moss', accentColor: '#FF9E2C', carapaceWidth: 0.40, clawScale: 1.15, shellCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['river_pebble_cluster', 'wooden_fishing_dock', 'cattail_reed_patch', 'cozy_fishing_rod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, buildMechanicalLeg,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_river', 'jade_moss', 'cobalt_tide'], 'vermilion_river');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carapaceWidth = clamp(options.carapaceWidth, 0.36, 0.50, 0.42);
    const clawScale = clamp(options.clawScale, 0.80, 1.30, 1.0);
    const shellCrest = options.shellCrest !== undefined ? Boolean(options.shellCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, carapaceWidth, clawScale, shellCrest, nightMode, scale: S });

    const PALETTES = {
        vermilion_river: { shell: '#D4543B', trim: '#8F2D21', belly: '#F7E2C6', moss: '#4E8C49', pebble: '#7A828E', glow: '#FF9E2C' },
        jade_moss: { shell: '#3E8268', trim: '#235243', belly: '#EAE4CE', moss: '#68A84B', pebble: '#6E7880', glow: '#7CFF6B' },
        cobalt_tide: { shell: '#3469A8', trim: '#1E3C66', belly: '#E5EEF5', moss: '#3B9682', pebble: '#626D7D', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_river;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shellW: carapaceWidth * S,
        halfW: carapaceWidth * 0.5 * S,
        shellD: carapaceWidth * 0.78 * S,
        halfD: carapaceWidth * 0.39 * S,
        shellH: carapaceWidth * 0.40 * S,
        hipY: 0.165 * S,
        footTipH: 0.016 * S,
        clawS: clawScale * S,
        rEye: 0.025 * S,
        rStalk: 0.012 * S,
        rPearl: 0.011 * S,
        legSpreadX: carapaceWidth * 0.5 * S + 0.145 * S,
        kneeSpreadX: carapaceWidth * 0.5 * S + 0.088 * S,
        kneeLiftY: 0.072 * S,
        legZ1: carapaceWidth * 0.16 * S,
        legZ2: -carapaceWidth * 0.04 * S,
        legZ3: -carapaceWidth * 0.23 * S
    });

    const matShell = makeMat('mat_crab_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.28,
        aoMode: 'warm', microKind: 'scales', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_crab_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.06, aoMode: 'warm', microKind: 'horn_bone'
    });
    const matBelly = makeMat('mat_crab_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_crab_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matPebble = makeMat('mat_crab_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.88, metalness: 0.02, aoMode: 'cool'
    });
    const matEye = makeMat('mat_crab_eye', 'glass_clear', {
        color: '#171A21', roughness: 0.08, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_crab_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matGlow = makeMat('mat_crab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matShellDecal = makeCanvasDecal('mat_crab_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.42)';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0.2, Math.PI * 2 - 0.2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 246, 229, 0.62)';
        ctx.lineWidth = w * 0.024;
        for (let i = -1; i <= 1; i++) {
            const yy = cy + i * r * 0.32;
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.52, yy);
            ctx.quadraticCurveTo(cx - r * 0.24, yy - r * 0.18, cx, yy);
            ctx.quadraticCurveTo(cx + r * 0.24, yy + r * 0.18, cx + r * 0.52, yy);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255, 246, 229, 0.50)';
        for (const [dx, dy] of [[-0.36, -0.42], [0.36, -0.42], [0, 0.56]]) {
            ctx.beginPath();
            ctx.arc(cx + dx * r, cy + dy * r, w * 0.035, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 512, clipCircle: true, roughness: 0.42, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_river;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crab_shell) matByName.mat_crab_shell.color.set(p.shell);
        if (matByName.mat_crab_trim) matByName.mat_crab_trim.color.set(p.trim);
        if (matByName.mat_crab_belly) matByName.mat_crab_belly.color.set(p.belly);
        if (matByName.mat_crab_moss) matByName.mat_crab_moss.color.set(p.moss);
        if (matByName.mat_crab_pebble) matByName.mat_crab_pebble.color.set(p.pebble);
        if (matByName.mat_crab_glow) {
            matByName.mat_crab_glow.color.set(g);
            setDayEmissive(matByName.mat_crab_glow, g, 0.12);
            setNightEmissive(matByName.mat_crab_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-35, 35], z: [-15, 15] }
    }));

    // Primary carapace sculpted via lofted cross-sections along Z
    const carapacePath = [
        [0, 0.005 * S, -L.halfD],
        [0, 0.028 * S, -L.halfD * 0.45],
        [0, 0.034 * S, L.halfD * 0.12],
        [0, 0.020 * S, L.halfD * 0.68],
        [0, 0.002 * S, L.halfD]
    ];
    const carapaceStations = [
        { t: 0.00, profile: 'd_trim', scaleX: L.shellH * 0.36, scaleY: L.halfW * 0.56 },
        { t: 0.28, profile: 'd_trim', scaleX: L.shellH * 0.72, scaleY: L.halfW * 0.94 },
        { t: 0.58, profile: 'd_trim', scaleX: L.shellH * 0.78, scaleY: L.halfW * 1.02 },
        { t: 0.84, profile: 'd_trim', scaleX: L.shellH * 0.58, scaleY: L.halfW * 0.84 },
        { t: 1.00, profile: 'd_trim', scaleX: L.shellH * 0.24, scaleY: L.halfW * 0.46 }
    ];
    const carapaceGeo = makeLoftSurface(carapacePath, carapaceStations, {
        tubularSeg: 14, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    const carapaceMesh = markNamedPart(makeMesh('crab_carapace', carapaceGeo, matShell));
    bodyPivot.add(carapaceMesh);
    carapaceGeo.dispose();

    // Sculpted dorsal branchial & cardiac lobes for rich organic top-down silhouette
    const lobeCenterGeo = makeSmoothBlob(L.halfW * 0.36, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.15, scaleY: 0.52, scaleZ: 0.92, seed: 11 });
    const lobeCenter = makeMesh('crab_lobe_cardiac', lobeCenterGeo, matShell);
    lobeCenter.position.set(0, L.shellH * 0.50, -L.halfD * 0.06);
    bodyPivot.add(lobeCenter);
    lobeCenterGeo.dispose();

    const lobeSideGeo = makeSmoothBlob(L.halfW * 0.32, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.48, scaleZ: 1.12, seed: 23 });
    for (const sgn of [-1, 1]) {
        const sideLobe = makeMesh(`crab_lobe_${sgn > 0 ? 'l' : 'r'}`, lobeSideGeo, matShell);
        sideLobe.position.set(sgn * L.halfW * 0.46, L.shellH * 0.38, L.halfD * 0.04);
        sideLobe.rotation.z = -sgn * 0.18;
        bodyPivot.add(sideLobe);
    }
    lobeSideGeo.dispose();

    // Rim flange around carapace equator
    const rimPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const rx = L.halfW * (0.98 + 0.05 * Math.cos(a * 2));
        const rz = L.halfD * (0.94 + 0.04 * Math.sin(a));
        rimPts.push([Math.sin(a) * rx, 0.016 * S + Math.cos(a) * 0.008 * S, Math.cos(a) * rz]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.014 * S, 24, 8, { closed: true, profile: 'd_trim', aspect: 0.72 });
    bodyPivot.add(makeMesh('crab_carapace_rim', rimGeo, matTrim));
    rimGeo.dispose();

    // Ventral cream plastron sternum
    const plastronGeo = makeRoundedBox(L.shellW * 0.78, L.shellH * 0.36, L.shellD * 0.80, 0.024 * S, 2, 2.35, 0.86);
    const plastron = markNamedPart(makeMesh('crab_plastron', plastronGeo, matBelly));
    plastron.position.set(0, -L.shellH * 0.12, -0.005 * S);
    bodyPivot.add(plastron);
    plastronGeo.dispose();

    // Dorsal river-wave decal centered on top carapace
    mountSurfaceDecal('crab_shell_emblem', carapaceMesh, matShellDecal, [L.shellW * 0.44, L.shellW * 0.44], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.01 * S]
    });

    // Frontal rostrum teeth & bioluminescent brow pearls
    const rostrumGeo = makeBeveledExtrude([[-0.014 * S, 0], [0.014 * S, 0], [0, 0.024 * S]], 0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S });
    const pearlGeo = new THREE.SphereGeometry(L.rPearl, 8, 6);
    for (const [idx, xFrac] of [-0.30, -0.11, 0.11, 0.30].entries()) {
        const tooth = makeMesh(`crab_rostrum_${idx + 1}`, rostrumGeo, matTrim);
        tooth.position.set(xFrac * L.halfW, 0.012 * S, L.halfD * 0.90);
        tooth.rotation.x = 0.22;
        bodyPivot.add(tooth);

        const pearl = makeMesh(`crab_brow_pearl_${idx + 1}`, pearlGeo, matGlow, false);
        pearl.position.set(xFrac * L.halfW * 1.45, L.shellH * 0.42, L.halfD * 0.72);
        bodyPivot.add(pearl);
    }
    rostrumGeo.dispose();
    pearlGeo.dispose();

    // Rear tucked segmented abdomen apron (back_34 detail + tail_pivot)
    const tailPivot = markNamedPart(mountPivotAtLocal('tail_pivot', bodyPivot, [0, -0.008 * S, -L.halfD * 0.88], {
        role: 'tail_apron', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 45] }
    }));
    const apronWidths = [L.shellW * 0.34, L.shellW * 0.28, L.shellW * 0.20];
    for (let i = 0; i < 3; i++) {
        const segGeo = makeRoundedBox(apronWidths[i], 0.022 * S, 0.032 * S, 0.008 * S, 2, 2.25);
        const seg = makeMesh(`crab_abdomen_${i + 1}`, segGeo, i === 0 ? matTrim : matBelly);
        seg.position.set(0, -i * 0.016 * S, -0.006 * S + i * 0.004 * S);
        seg.rotation.x = 0.28 + i * 0.18;
        tailPivot.add(seg);
        segGeo.dispose();
    }

    // Structure knob: Dorsal lateral shell spikes + asymmetric mossy river-pebble cluster
    if (shellCrest) {
        const spineGeo = makeBeveledExtrude([[-0.016 * S, 0], [0.016 * S, 0], [0, 0.036 * S]], 0.014 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const [k, zFrac] of [0.34, 0.02, -0.30].entries()) {
                const sp = makeMesh(`crab_spine_${side}${k + 1}`, spineGeo, matTrim);
                const xEdge = sgn * L.halfW * (0.94 - Math.abs(zFrac) * 0.18);
                sp.position.set(xEdge, 0.026 * S, zFrac * L.halfD);
                sp.rotation.set(0.10, -sgn * (Math.PI * 0.44 - zFrac * 0.35), -sgn * 0.22);
                bodyPivot.add(sp);
            }
        }
        spineGeo.dispose();

        // Hero Asymmetry: Left-rear mossy patch & river pebbles resting on carapace
        const mossGeoA = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.05, seed: 7 });
        const mossA = makeMesh('crab_moss_tuft_1', mossGeoA, matMoss);
        mossA.position.set(L.halfW * 0.42, L.shellH * 0.56, -L.halfD * 0.34);
        mossA.rotation.set(-0.18, 0.32, -0.24);
        bodyPivot.add(mossA);
        mossGeoA.dispose();

        const mossGeoB = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.15, scaleY: 0.45, scaleZ: 0.95, seed: 19 });
        const mossB = makeMesh('crab_moss_tuft_2', mossGeoB, matMoss);
        mossB.position.set(L.halfW * 0.20, L.shellH * 0.62, -L.halfD * 0.46);
        mossB.rotation.set(-0.22, -0.25, -0.10);
        bodyPivot.add(mossB);
        mossGeoB.dispose();

        const pebSpecs = [
            { pos: [L.halfW * 0.48, L.shellH * 0.61, -L.halfD * 0.26], r: 0.026 * S, sy: 0.65 },
            { pos: [L.halfW * 0.34, L.shellH * 0.64, -L.halfD * 0.40], r: 0.019 * S, sy: 0.72 },
            { pos: [L.halfW * 0.56, L.shellH * 0.52, -L.halfD * 0.42], r: 0.015 * S, sy: 0.78 }
        ];
        for (const [i, ps] of pebSpecs.entries()) {
            const pGeo = makeSmoothBlob(ps.r, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.15, scaleY: ps.sy, scaleZ: 1.0, seed: 31 + i });
            const peb = makeMesh(`crab_pebble_${i + 1}`, pGeo, matPebble);
            peb.position.set(ps.pos[0], ps.pos[1], ps.pos[2]);
            peb.rotation.set((rand() - 0.5) * 0.25, rand() * 1.4, (rand() - 0.5) * 0.25);
            bodyPivot.add(peb);
            pGeo.dispose();
        }
    }

    // Head Pivot: Stalked Vinyl Eyes, Antennules & Articulated Mouthparts (jaw_pivot)
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, 0.026 * S, L.halfD * 0.78], {
        role: 'head_look', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-20, 20], z: [-10, 10] }
    }));

    const cupGeo = makeSmoothBlob(L.rEye * 1.18, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.92 });
    const eyeGlobeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    eyeGlobeGeo.scale(0.95, 1.04, 0.72);
    const clBigGeo = new THREE.SphereGeometry(L.rEye * 0.28, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(L.rEye * 0.13, 6, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stalkPivot = markNamedPart(mountPivotAtLocal(`eyestalk_${side}_pivot`, headPivot, [sgn * L.halfW * 0.34, 0.018 * S, 0.008 * S], {
            role: 'eyestalk_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-25, 25] }
        }));
        const stalkOff = makeOffsetGroup(stalkPivot, `eyestalk_${side}_off`, { rot: [0.10, 0, -sgn * (side === 'l' ? 0.18 : 0.11)] });
        const stalkGeo = makeTaperedTube([[0, -0.012 * S, 0], [sgn * 0.004 * S, 0.032 * S, 0.005 * S], [sgn * 0.006 * S, 0.068 * S, 0.008 * S]], [L.rStalk * 1.15, L.rStalk * 0.88, L.rStalk * 1.18], 8, 8);
        stalkOff.add(makeMesh(`crab_stalk_${side}`, stalkGeo, matShell));
        stalkGeo.dispose();

        const cup = makeMesh(`crab_eyecup_${side}`, cupGeo, matShell);
        cup.position.set(sgn * 0.006 * S, 0.072 * S, 0.003 * S);
        stalkOff.add(cup);

        const eye = makeMesh(`crab_eye_${side}`, eyeGlobeGeo, matEye, false);
        eye.userData.aoOccluder = false;
        eye.userData.aoReceiver = false;
        eye.position.set(sgn * 0.006 * S, 0.074 * S, 0.018 * S);
        const clA = makeMesh(`crab_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-L.rEye * 0.25, L.rEye * 0.28, L.rEye * 0.56);
        const clB = makeMesh(`crab_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(L.rEye * 0.24, -L.rEye * 0.22, L.rEye * 0.56);
        eye.add(clA, clB);
        stalkOff.add(eye);

        // Antennule feeler
        const antGeo = makeTaperedTube([
            [sgn * 0.022 * S, -0.002 * S, 0.014 * S],
            [sgn * 0.044 * S, 0.012 * S, 0.042 * S],
            [sgn * 0.064 * S, 0.006 * S, 0.062 * S]
        ], [0.006 * S, 0.004 * S, 0.002 * S], 8, 6);
        headPivot.add(makeMesh(`crab_antenna_${side}`, antGeo, matTrim));
        antGeo.dispose();
    }
    cupGeo.dispose(); eyeGlobeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    // Articulated Jaw / Mouthparts
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.036 * S, 0.010 * S], {
        role: 'mandible', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const mouthPlateGeo = makeRoundedBox(0.064 * S, 0.024 * S, 0.022 * S, 0.008 * S, 2, 2.25);
    jawPivot.add(makeMesh('crab_mouth_frame', mouthPlateGeo, matTrim));
    mouthPlateGeo.dispose();

    const maxGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.016 * S, 0.007 * S, 2, 2.25);
    for (const sgn of [-1, 1]) {
        const mx = makeMesh(`crab_maxilliped_${sgn > 0 ? 'l' : 'r'}`, maxGeo, matBelly);
        mx.position.set(sgn * 0.018 * S, -0.004 * S, 0.010 * S);
        mx.rotation.y = -sgn * 0.16;
        jawPivot.add(mx);
    }
    maxGeo.dispose();

    // Hero Chelipeds (Left Cutter Claw 0.94x, Right Crusher Claw 1.12x)
    const clawSides = [
        { side: 'l', sgn: 1, cMul: 0.94, yawOut: 0.34 },
        { side: 'r', sgn: -1, cMul: 1.12, yawOut: -0.28 }
    ];
    for (const cs of clawSides) {
        const { side, sgn, cMul, yawOut } = cs;
        const cS = L.clawS * cMul;
        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_pivot`, bodyPivot, [sgn * L.halfW * 0.68, -0.014 * S, L.halfD * 0.56], {
            role: 'cheliped_shoulder', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-40, 40], z: [-25, 25] }
        }));
        const armOff = makeOffsetGroup(armPivot, `arm_${side}_off`, { rot: [0.06, yawOut, 0] });

        const shCollarGeo = makeSmoothBlob(0.032 * cS, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.1 });
        armOff.add(makeMesh(`crab_arm_collar_${side}`, shCollarGeo, matTrim));
        shCollarGeo.dispose();

        const pElbow = [sgn * 0.065 * cS, 0.012 * cS, 0.088 * cS];
        const merusGeo = makeTaperedTube([[0, 0, -0.012 * cS], [sgn * 0.042 * cS, 0.016 * cS, 0.045 * cS], pElbow], [0.026 * cS, 0.030 * cS, 0.028 * cS], 8, 8);
        armOff.add(makeMesh(`crab_merus_${side}`, merusGeo, matShell));
        merusGeo.dispose();

        const carpusGeo = makeSmoothBlob(0.034 * cS, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.12 });
        const carpus = makeMesh(`crab_carpus_${side}`, carpusGeo, matTrim);
        carpus.position.set(pElbow[0], pElbow[1], pElbow[2]);
        armOff.add(carpus);
        carpusGeo.dispose();

        const clawPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_pivot`, armOff, pElbow, {
            role: 'pincer_wrist', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 40], y: [-35, 35], z: [-25, 25] }
        }));
        const clawOff = makeOffsetGroup(clawPivot, `claw_${side}_off`, { rot: [-0.08, -sgn * 0.62, sgn * 0.14] });

        // Chunky vinyl-chibi palm (manus)
        const rPalm = 0.056 * cS;
        const palmGeo = makeSmoothBlob(rPalm, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 0.78, scaleY: 0.92, scaleZ: 1.38, seed: 41 });
        const palm = makeMesh(`crab_palm_${side}`, palmGeo, matShell);
        palm.position.set(0, 0.010 * cS, 0.064 * cS);
        clawOff.add(palm);
        palmGeo.dispose();

        // Cream ventral palm accent
        const palmBellyGeo = makeSmoothBlob(rPalm * 0.82, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.72, scaleY: 0.56, scaleZ: 1.24 });
        const palmBelly = makeMesh(`crab_palm_belly_${side}`, palmBellyGeo, matBelly);
        palmBelly.position.set(0, -0.020 * cS, 0.062 * cS);
        clawOff.add(palmBelly);
        palmBellyGeo.dispose();

        // Glowing knuckle pearl accent
        const knPearl = makeMesh(`crab_claw_pearl_${side}`, new THREE.SphereGeometry(L.rPearl * 0.95, 8, 6), matGlow, false);
        knPearl.position.set(sgn * rPalm * 0.56, 0.032 * cS, 0.048 * cS);
        clawOff.add(knPearl);

        // Fixed lower finger (pollex)
        const pollexGeo = makeTaperedTube([
            [0, -0.018 * cS, 0.095 * cS],
            [-sgn * 0.008 * cS, -0.022 * cS, 0.150 * cS],
            [-sgn * 0.024 * cS, -0.004 * cS, 0.192 * cS]
        ], [0.024 * cS, 0.018 * cS, 0.007 * cS], 8, 8);
        clawOff.add(makeMesh(`crab_pollex_${side}`, pollexGeo, matBelly));
        pollexGeo.dispose();

        // Articulated movable upper dactyl pincer
        const pincerPivot = markNamedPart(mountPivotAtLocal(`pincer_${side}_pivot`, clawOff, [0, 0.026 * cS, 0.102 * cS], {
            role: 'pincer_dactyl', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-38, 10] }
        }));
        const pincerOff = makeOffsetGroup(pincerPivot, `pincer_${side}_off`, { rot: [-0.24, 0, 0] });
        const dactylGeo = makeTaperedTube([
            [0, 0, -0.008 * cS],
            [-sgn * 0.006 * cS, 0.012 * cS, 0.048 * cS],
            [-sgn * 0.022 * cS, -0.010 * cS, 0.094 * cS]
        ], [0.022 * cS, 0.017 * cS, 0.007 * cS], 8, 8);
        pincerOff.add(makeMesh(`crab_dactyl_${side}`, dactylGeo, matTrim));
        dactylGeo.dispose();

        // Twin chunky pincer teeth inside jaw
        const toothGeo = new THREE.SphereGeometry(0.009 * cS, 6, 6);
        for (const [ti, tz] of [0.032, 0.058].entries()) {
            const dt = makeMesh(`crab_tooth_${side}${ti + 1}`, toothGeo, matBelly);
            dt.position.set(-sgn * 0.005 * cS, -0.006 * cS, tz * cS);
            pincerOff.add(dt);
        }
        toothGeo.dispose();
    }

    // 6 Articulated Walking Legs (l1..3, r1..3) via buildMechanicalLeg — all tips planted flat at y = 0
    const legSpecs = [
        { idx: 1, zHip: L.legZ1, zKnee: L.legZ1 + 0.055 * S, zFoot: L.legZ1 + 0.092 * S, xMul: 1.00, rMul: 1.00 },
        { idx: 2, zHip: L.legZ2, zKnee: L.legZ2 - 0.012 * S, zFoot: L.legZ2 - 0.020 * S, xMul: 1.06, rMul: 0.96 },
        { idx: 3, zHip: L.legZ3, zKnee: L.legZ3 - 0.068 * S, zFoot: L.legZ3 - 0.115 * S, xMul: 0.94, rMul: 0.88 }
    ];
    const coxaCapGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.0 });
    const kneeCapGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.0 });
    const dactylTipGeo = makeBeveledExtrude([[-0.011 * S, 0], [0.011 * S, 0], [0, -L.footTipH * 1.45]], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S });

    let frontLegLen = 0.22 * S;
    let rearLegLen = 0.22 * S;

    for (const ls of legSpecs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${ls.idx}`;
            const coxaPos = [sgn * L.halfW * 0.72, -0.022 * S, ls.zHip];
            const kneePos = [sgn * L.kneeSpreadX * ls.xMul, L.kneeLiftY, ls.zKnee];
            const footPos = [sgn * L.legSpreadX * ls.xMul, -L.hipY + L.footTipH, ls.zFoot];

            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos, kneePos, footPos,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaAxes: ['y'],
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { x: [-30, 30] },
                kneeLimitsDeg: { x: [-40, 35] }
            });

            if (ls.idx === 1 && side === 'l') frontLegLen = leg.legLength;
            if (ls.idx === 3 && side === 'l') rearLegLen = leg.legLength;

            const coxaCap = makeMesh(`crab_coxa_${side}${ls.idx}`, coxaCapGeo, matTrim);
            leg.femurHost.add(coxaCap);

            const rFemA = 0.021 * S * ls.rMul;
            const rFemB = 0.017 * S * ls.rMul;
            makeStrutBetween(`crab_femur_${side}${ls.idx}`, [0, 0, 0], leg.femurEndLocal, [rFemA, rFemB], matShell, {
                embed: 0.010 * S, radialSeg: 8, parent: leg.femurHost
            });

            const kneeCap = makeMesh(`crab_knee_${side}${ls.idx}`, kneeCapGeo, matTrim);
            leg.kneePivot.add(kneeCap);

            const rTibA = 0.017 * S * ls.rMul;
            const rTibB = 0.010 * S * ls.rMul;
            makeStrutBetween(`crab_tibia_${side}${ls.idx}`, [0, 0, 0], leg.footEndLocal, [rTibA, rTibB], matShell, {
                embed: 0.008 * S, radialSeg: 8, parent: leg.kneePivot
            });

            const tip = makeMesh(`crab_foot_tip_${side}${ls.idx}`, dactylTipGeo, matTrim);
            tip.position.set(leg.footEndLocal[0], leg.footEndLocal[1] + 0.006 * S, leg.footEndLocal[2]);
            leg.kneePivot.add(tip);
        }
    }
    coxaCapGeo.dispose(); kneeCapGeo.dispose(); dactylTipGeo.dispose();

    // Standard Creature Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.shellH * 0.56, -0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.006 * S, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, L.shellH * 0.78, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(carapaceMesh, { name: 'col_crab_carapace', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'x' });
    addAutoCollider(animGroup, { name: 'col_crab_bounds', type: 'box', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.legZ1 - L.legZ3).toFixed(4))
        }
    });
}