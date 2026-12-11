// Asset: coral_sea_turtle | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl-chibi sea turtle with domed scute carapace, articulated hydrofoil flippers, and optional reef coral/barnacle ornaments.

export const meta = {
    id: 'coral_sea_turtle',
    name: 'Coral Sea Turtle',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'armored_shell', 'reef_companion'],
    sceneTags: ['aquatic', 'sea_turtle', 'turtle', 'underwater', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_reef', options: ['emerald_reef', 'amber_hawksbill', 'abyssal_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellWidth: { type: 'number', group: 'proportion', default: 0.74, min: 0.62, max: 0.88, step: 0.06 },
        flipperSpan: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        shellOrnament: { type: 'select', group: 'structure', default: 'reef_barnacles', options: ['clean', 'reef_barnacles', 'coral_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Reef Glider', values: { colorway: 'emerald_reef', accentColor: '', shellWidth: 0.74, flipperSpan: 0.62, shellOrnament: 'reef_barnacles', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Hatchling Swimmer', values: { colorway: 'amber_hawksbill', accentColor: '', shellWidth: 0.62, flipperSpan: 0.48, shellOrnament: 'clean', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Coral Leviathan', values: { colorway: 'abyssal_jade', accentColor: '', shellWidth: 0.88, flipperSpan: 0.78, shellOrnament: 'coral_crown', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Tide', values: { colorway: 'abyssal_jade', accentColor: '#00E5FF', shellWidth: 0.76, flipperSpan: 0.64, shellOrnament: 'coral_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Streamlined Hawksbill', values: { colorway: 'amber_hawksbill', accentColor: '#FF9E2C', shellWidth: 0.68, flipperSpan: 0.72, shellOrnament: 'clean', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['reef_manta_ray', 'glowing_jellyfish_lantern', 'sunken_coral_arch', 'abyssal_nautilus_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFaceted,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures, buildCreatureFin,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_reef', 'amber_hawksbill', 'abyssal_jade'], 'emerald_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellWidth = clamp(options.shellWidth, 0.62, 0.88, 0.74);
    const flipperSpan = clamp(options.flipperSpan, 0.48, 0.78, 0.62);
    const shellOrnament = pick(options.shellOrnament, ['clean', 'reef_barnacles', 'coral_crown'], 'reef_barnacles');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shellWidth, flipperSpan, shellOrnament, nightMode, scale: S });

    const PALETTES = {
        emerald_reef: {
            shell: '#2B7A5B', scuteDark: '#1C4E3C', skin: '#62A87C',
            plastron: '#EFE2C0', coral: '#E86A58', barnacle: '#D8D2C5', glow: '#00E5FF'
        },
        amber_hawksbill: {
            shell: '#9E5A2B', scuteDark: '#5C3116', skin: '#B89B5E',
            plastron: '#F4E6C8', coral: '#D94F6A', barnacle: '#DDD5C7', glow: '#FF9E2C'
        },
        abyssal_jade: {
            shell: '#1D5263', scuteDark: '#123140', skin: '#45838C',
            plastron: '#CBDDE0', coral: '#C94B7C', barnacle: '#B8C4CC', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shellLen = shellWidth * 1.24;
    const L = strictLayout({
        S,
        bodyLen: shellLen * 0.90 * S,
        halfL: shellLen * 0.45 * S,
        shellLen: shellLen * S,
        shellHalfL: shellLen * 0.5 * S,
        shellRx: shellWidth * 0.5 * S,
        shellRy: 0.25 * S,
        shellBaseY: -0.05 * S,
        shellTopY: 0.23 * S,
        plastronY: -0.115 * S,
        flipperSpan: flipperSpan * S,
        headLen: 0.30 * S,
        headW: 0.22 * S,
        headH: 0.20 * S,
        tailLen: 0.24 * S
    });

    const matShell = makeMat('mat_turtle_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.28, microKind: 'scales'
    });
    const matScuteDark = makeMat('mat_turtle_scute_dark', 'secondary_trim', {
        color: pal.scuteDark, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone'
    });
    const matSkin = makeMat('mat_turtle_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matPlastron = makeMat('mat_turtle_plastron', 'organic_skin', {
        color: pal.plastron, roughness: 0.58, metalness: 0.02, microKind: 'horn_bone'
    });
    const matCoral = makeMat('mat_turtle_coral', 'cloth_accent', {
        color: pal.coral, roughness: 0.62, metalness: 0.02, microKind: 'stone'
    });
    const matBarnacle = makeMat('mat_turtle_barnacle', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matGlow = makeMat('mat_turtle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matShellDecal = makeCanvasDecal('mat_turtle_scute_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.scuteDark;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.plastron;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.12, cy + Math.sin(a) * w * 0.12);
            ctx.lineTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.085, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turtle_shell) matByName.mat_turtle_shell.color.set(p.shell);
        if (matByName.mat_turtle_scute_dark) matByName.mat_turtle_scute_dark.color.set(p.scuteDark);
        if (matByName.mat_turtle_skin) matByName.mat_turtle_skin.color.set(p.skin);
        if (matByName.mat_turtle_plastron) matByName.mat_turtle_plastron.color.set(p.plastron);
        if (matByName.mat_turtle_coral) matByName.mat_turtle_coral.color.set(p.coral);
        if (matByName.mat_turtle_barnacle) matByName.mat_turtle_barnacle.color.set(p.barnacle);
        if (matByName.mat_turtle_glow) {
            matByName.mat_turtle_glow.color.set(g);
            setDayEmissive(matByName.mat_turtle_glow, g, 0.38);
            setNightEmissive(matByName.mat_turtle_glow, g, 1.65);
        }
        if (matByName.mat_turtle_scute_decal) {
            setDayEmissive(matByName.mat_turtle_scute_decal, g, 0.18);
            setNightEmissive(matByName.mat_turtle_scute_decal, g, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.shellRx * 0.78, L.shellRy * 0.62, 0.88, 0.68, 0.015 * S, {
        dorsalRidge: 0.03, bellyFlat: 0.36
    });
    const torsoMesh = markNamedPart(makeMesh('turtle_torso_core', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matSkin));
    torsoMesh.position.set(0, -0.025 * S, 0);
    bodyPivot.add(torsoMesh);

    const makeDomeProfile = (rx, ryBot, ryTop) => {
        const pts = [];
        const n = 14;
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const y = sa >= 0 ? Math.pow(sa, 0.82) * ryTop : sa * ryBot;
            pts.push([ca * rx, y]);
        }
        return pts;
    };

    const shellStations = [
        { z: -L.shellHalfL, w: 0.24, hTop: 0.22, hBot: 0.16, yOff: 0.015 },
        { z: -L.shellHalfL * 0.76, w: 0.72, hTop: 0.68, hBot: 0.34, yOff: 0.008 },
        { z: -L.shellHalfL * 0.36, w: 0.96, hTop: 0.96, hBot: 0.42, yOff: 0.0 },
        { z: L.shellHalfL * 0.08, w: 1.0, hTop: 1.0, hBot: 0.44, yOff: 0.0 },
        { z: L.shellHalfL * 0.56, w: 0.90, hTop: 0.86, hBot: 0.38, yOff: 0.005 },
        { z: L.shellHalfL * 0.86, w: 0.62, hTop: 0.54, hBot: 0.28, yOff: 0.018 },
        { z: L.shellHalfL, w: 0.28, hTop: 0.24, hBot: 0.18, yOff: 0.028 }
    ];
    const shellPath = shellStations.map((st) => [0, L.shellBaseY + st.yOff * S, st.z]);
    const shellLoftStations = shellStations.map((st, idx) => ({
        t: idx / (shellStations.length - 1),
        profile: makeDomeProfile(L.shellRx * st.w, L.shellRy * 0.26 * st.hBot, L.shellRy * 1.04 * st.hTop),
        scaleX: 1,
        scaleY: 1
    }));
    const carapaceGeo = makeLoftSurface(shellPath, shellLoftStations, {
        tubularSeg: 22, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const carapaceMesh = markNamedPart(makeMesh('turtle_carapace_dome', carapaceGeo, matShell));
    bodyPivot.add(carapaceMesh);
    carapaceGeo.dispose();

    const evalCarapaceTop = (zNorm) => {
        const clamped = Math.max(-0.92, Math.min(0.92, zNorm));
        const domeFactor = Math.sqrt(Math.max(0.05, 1 - clamped * clamped * 0.92));
        const shift = clamped > 0 ? 1 - clamped * 0.08 : 1 - Math.abs(clamped) * 0.14;
        const y = L.shellBaseY + L.shellRy * 1.02 * domeFactor * shift;
        const rx = L.shellRx * Math.sqrt(Math.max(0.08, 1 - clamped * clamped * 0.86));
        return { y, rx };
    };

    const rimPts = [];
    const rimCount = 24;
    for (let i = 0; i < rimCount; i++) {
        const a = (i / rimCount) * Math.PI * 2;
        const zn = Math.cos(a);
        const xn = Math.sin(a);
        const taper = zn < 0 ? 1 - Math.abs(zn) * 0.14 : 1 - zn * 0.06;
        const x = xn * L.shellRx * 0.985 * taper;
        const z = zn * L.shellHalfL * 0.985;
        const yLift = zn > 0.55 ? (zn - 0.55) * 0.06 * S : (zn < -0.55 ? (-zn - 0.55) * 0.035 * S : 0);
        rimPts.push([x, L.shellBaseY + 0.008 * S + yLift, z]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.032 * S, 32, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(markNamedPart(makeMesh('turtle_shell_rim', rimGeo, matScuteDark)));
    rimGeo.dispose();

    const makeHexScute2D = (rx, rz) => [
        [0, rz], [rx * 0.88, rz * 0.52], [rx * 0.88, -rz * 0.52],
        [0, -rz], [-rx * 0.88, -rz * 0.52], [-rx * 0.88, rz * 0.52]
    ];

    const centerScuteSpecs = [
        { zn: 0.54, rx: 0.115 * S, rz: 0.095 * S, pitch: 0.30 },
        { zn: 0.24, rx: 0.140 * S, rz: 0.110 * S, pitch: 0.10 },
        { zn: -0.06, rx: 0.145 * S, rz: 0.112 * S, pitch: -0.05 },
        { zn: -0.36, rx: 0.130 * S, rz: 0.105 * S, pitch: -0.22 },
        { zn: -0.64, rx: 0.100 * S, rz: 0.088 * S, pitch: -0.36 }
    ];
    let heroScuteMesh = null;
    for (const [idx, sc] of centerScuteSpecs.entries()) {
        const pt = evalCarapaceTop(sc.zn);
        const sGeo = makeBeveledExtrude(makeHexScute2D(sc.rx, sc.rz), 0.032 * S, 0.009 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 });
        const sMesh = makeMesh(`turtle_scute_center_${idx}`, sGeo, idx % 2 === 0 ? matScuteDark : matShell);
        sMesh.position.set(0, pt.y - 0.004 * S, sc.zn * L.shellHalfL);
        sMesh.rotation.x = sc.pitch;
        bodyPivot.add(sMesh);
        sGeo.dispose();
        if (idx === 1) heroScuteMesh = sMesh;
    }

    if (heroScuteMesh) {
        mountSurfaceDecal('turtle_scute_emblem', heroScuteMesh, matShellDecal, [0.16 * S, 0.16 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
        });
    }

    const sideScuteSpecs = [
        { zn: 0.38, rx: 0.115 * S, rz: 0.105 * S, pitch: 0.18, roll: 0.56 },
        { zn: 0.06, rx: 0.130 * S, rz: 0.115 * S, pitch: 0.02, roll: 0.58 },
        { zn: -0.26, rx: 0.122 * S, rz: 0.108 * S, pitch: -0.14, roll: 0.56 },
        { zn: -0.54, rx: 0.095 * S, rz: 0.090 * S, pitch: -0.28, roll: 0.52 }
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, sc] of sideScuteSpecs.entries()) {
            const pt = evalCarapaceTop(sc.zn);
            const sGeo = makeBeveledExtrude(makeHexScute2D(sc.rx, sc.rz), 0.028 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 });
            const sMesh = makeMesh(`turtle_scute_${side}_${idx}`, sGeo, idx % 2 === 1 ? matScuteDark : matShell);
            sMesh.position.set(sgn * pt.rx * 0.54, pt.y - 0.062 * S, sc.zn * L.shellHalfL);
            sMesh.rotation.set(sc.pitch, sgn * -0.08, -sgn * sc.roll);
            bodyPivot.add(sMesh);
            sGeo.dispose();
        }
    }

    const plastronGeo = makeRoundedBox(L.shellRx * 1.24, 0.055 * S, L.shellLen * 0.72, 0.026 * S, { segments: 3, smoothness: 2.3, flatAxes: ['y'] });
    const plastronMesh = markNamedPart(makeMesh('turtle_plastron', plastronGeo, matPlastron));
    plastronMesh.position.set(0, L.plastronY, -0.02 * S);
    bodyPivot.add(plastronMesh);
    plastronGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bridgeGeo = makeRoundedBox(L.shellRx * 0.34, 0.055 * S, L.shellLen * 0.38, 0.018 * S, { segments: 2, smoothness: 2.2 });
        const bridge = makeMesh(`turtle_plastron_bridge_${side}`, bridgeGeo, matPlastron);
        bridge.position.set(sgn * L.shellRx * 0.64, L.plastronY + 0.036 * S, -0.02 * S);
        bridge.rotation.z = sgn * 0.42;
        bodyPivot.add(bridge);
        bridgeGeo.dispose();
    }

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matSkin, {
        scale: S, name: 'turtle_neck', pivotName: 'neck_pivot', bonePrefix: 'neck',
        zNeck: L.halfL * 0.78, embedChest: 0.08 * S, embedHead: 0.05 * S,
        neckH: 0.055 * S, neckFwd: 0.16 * S,
        rBase: 0.105 * S, rMid: 0.088 * S, rTip: 0.082 * S,
        craniumW: L.headW, craniumH: L.headH, boneCount: 2,
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-18, 18] }
    });
    markNamedPart(neckRes.neckPivot);

    const collarPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        collarPts.push([Math.cos(a) * 0.112 * S, Math.sin(a) * 0.095 * S, 0]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 18, 8, { closed: true });
    const collarMesh = makeMesh('turtle_neck_collar', collarGeo, matSkin);
    collarMesh.position.set(0, -0.01 * S, L.halfL * 0.86);
    bodyPivot.add(collarMesh);
    collarGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-38, 38], z: [-20, 20] }
    }));

    const headSpec = {
        headProfile: 'default', headLen: L.headLen,
        craniumW: L.headW, craniumH: L.headH,
        snoutW: L.headW * 0.64, snoutH: L.headH * 0.56,
        snoutDrop: 0.028 * S, browRidge: 0.05, cheekFullness: 0.10
    };
    const headMesh = markNamedPart(makeMesh('turtle_head', makeCreatureHeadLoft(headSpec), matSkin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matSkin, trim: matScuteDark, nostril: matScuteDark
    }, {
        archetypeRole: 'default', irisColor: glowHex, pupilShape: 'round',
        eyeRadius: 0.036 * S, hasArticulatedJaw: true, jawOpenRatio: 0.06
    });

    const crownScaleSpecs = [
        { u: 0.32, theta: 0, rx: 0.044 * S, ry: 0.014 * S, rz: 0.048 * S },
        { u: 0.52, theta: 26, rx: 0.032 * S, ry: 0.012 * S, rz: 0.036 * S },
        { u: 0.52, theta: -26, rx: 0.032 * S, ry: 0.012 * S, rz: 0.036 * S }
    ];
    for (const [idx, cs] of crownScaleSpecs.entries()) {
        const pt = evalCreatureHeadPoint(headSpec, cs.u, cs.theta, -0.004 * S);
        const geo = makeRoundedBox(cs.rx * 2, cs.ry * 2, cs.rz * 2, cs.ry * 0.7, { segments: 2, smoothness: 2.2 });
        const scMesh = makeMesh(`turtle_head_scale_${idx}`, geo, matScuteDark);
        scMesh.position.set(pt[0], pt[1], pt[2]);
        headPivot.add(scMesh);
        geo.dispose();
    }

    const finPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, [
            sgn * L.shellRx * 0.70, L.plastronY + 0.055 * S, L.shellHalfL * 0.42
        ], {
            role: 'pectoral_fin', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-45, 45] }
        }));
        finPivots[side] = finPivot;

        const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, { rot: [0.06, sgn * -0.14, sgn * -0.08] });

        const shoulderGeo = makeSmoothBlob(0.072 * S, { scaleX: 1.15, scaleY: 0.72, scaleZ: 1.1, seed: sgn > 0 ? 11 : 17 });
        const shoulderMesh = makeMesh(`turtle_shoulder_${side}`, shoulderGeo, matSkin);
        shoulderMesh.position.set(sgn * 0.02 * S, 0, 0);
        finOffset.add(shoulderMesh);
        shoulderGeo.dispose();

        buildCreatureFin(`turtle_front_flipper_${side}`, null, matSkin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.13 * S, zEnd: -0.11 * S,
            finSpan: L.flipperSpan, sweepBack: L.flipperSpan * 0.44,
            thickness: 0.044 * S, embed: 0.03 * S,
            rayCount: 4, rayMat: matScuteDark, parent: finOffset
        });

        for (let k = 0; k < 4; k++) {
            const t = (k + 0.5) / 4;
            const sx = sgn * (0.09 * S + t * L.flipperSpan * 0.78);
            const sz = 0.095 * S - t * L.flipperSpan * 0.34;
            const scaleW = (0.068 - t * 0.024) * S;
            const scaleGeo = makeRoundedBox(scaleW, 0.022 * S, scaleW * 0.62, 0.008 * S, { segments: 2, smoothness: 2.2 });
            const scaleMesh = makeMesh(`turtle_flipper_scale_${side}_${k}`, scaleGeo, matScuteDark);
            scaleMesh.position.set(sx, 0.012 * S, sz);
            scaleMesh.rotation.y = sgn * -0.44;
            finOffset.add(scaleMesh);
            scaleGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rearPivot = markNamedPart(mountPivotAtLocal(`rear_fin_${side}_pivot`, bodyPivot, [
            sgn * L.shellRx * 0.46, L.plastronY + 0.045 * S, -L.shellHalfL * 0.70
        ], {
            role: 'pelvic_fin', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-25, 25], z: [-22, 22] }
        }));
        const rearOffset = makeOffsetGroup(rearPivot, `rear_fin_${side}_offset`, { rot: [0.04, sgn * -0.58, sgn * -0.06] });
        buildCreatureFin(`turtle_rear_flipper_${side}`, null, matSkin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.075 * S, zEnd: -0.075 * S,
            finSpan: L.flipperSpan * 0.42, sweepBack: L.flipperSpan * 0.28,
            thickness: 0.028 * S, embed: 0.025 * S,
            rayCount: 2, rayMat: matScuteDark, parent: rearOffset
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'aquatic_propulsion', name: 'turtle_tail',
        length: L.tailLen, rMid: 0.040 * S, rTip: 0.014 * S, boneCount: 2, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-30, 30] } });
    }

    const gemPositions = [
        [L.shellRx * 0.72, L.shellBaseY + 0.055 * S, L.shellHalfL * 0.34],
        [-L.shellRx * 0.72, L.shellBaseY + 0.055 * S, -L.shellHalfL * 0.24]
    ];
    for (const [idx, gp] of gemPositions.entries()) {
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
        const gemMesh = makeMesh(`turtle_bio_pearl_${idx}`, gemGeo, matGlow, false);
        gemMesh.position.set(gp[0], gp[1], gp[2]);
        bodyPivot.add(gemMesh);
    }

    if (shellOrnament === 'reef_barnacles' || shellOrnament === 'coral_crown') {
        const barnacleSpecs = [
            { x: -L.shellRx * 0.56, z: -L.shellHalfL * 0.42, r: 0.044 * S, h: 0.052 * S, tiltZ: 0.42, tiltX: -0.22 },
            { x: -L.shellRx * 0.46, z: -L.shellHalfL * 0.56, r: 0.032 * S, h: 0.040 * S, tiltZ: 0.38, tiltX: -0.30 },
            { x: -L.shellRx * 0.64, z: -L.shellHalfL * 0.28, r: 0.028 * S, h: 0.034 * S, tiltZ: 0.50, tiltX: -0.14 },
            { x: L.shellRx * 0.60, z: L.shellHalfL * 0.44, r: 0.036 * S, h: 0.044 * S, tiltZ: -0.46, tiltX: 0.22 }
        ];
        for (const [idx, bn] of barnacleSpecs.entries()) {
            const pt = evalCarapaceTop(bn.z / L.shellHalfL);
            const bGeo = makeLatheProfile([
                [0, 0], [bn.r, 0], [bn.r * 0.88, bn.h * 0.45], [bn.r * 0.56, bn.h], [bn.r * 0.32, bn.h * 0.78], [0, bn.h * 0.72]
            ], 10);
            const bMesh = makeMesh(`turtle_barnacle_${idx}`, bGeo, matBarnacle);
            bMesh.position.set(bn.x, pt.y - 0.085 * S, bn.z);
            bMesh.rotation.set(bn.tiltX + (rand() - 0.5) * 0.08, rand() * Math.PI, bn.tiltZ);
            bodyPivot.add(bMesh);
            bGeo.dispose();
        }
    }

    if (shellOrnament === 'coral_crown') {
        const ptCoral = evalCarapaceTop(-0.34);
        const coralOrigin = [L.shellRx * 0.44, ptCoral.y - 0.065 * S, -L.shellHalfL * 0.34];
        const coralBranches = [
            { pts: [[0, -0.015 * S, 0], [0.03 * S, 0.08 * S, -0.02 * S], [0.08 * S, 0.16 * S, -0.05 * S]], r: [0.026 * S, 0.019 * S, 0.013 * S] },
            { pts: [[0.015 * S, 0.03 * S, 0], [-0.03 * S, 0.11 * S, -0.04 * S], [-0.05 * S, 0.17 * S, -0.08 * S]], r: [0.020 * S, 0.015 * S, 0.011 * S] },
            { pts: [[0.025 * S, 0.05 * S, -0.01 * S], [0.09 * S, 0.10 * S, 0.03 * S], [0.13 * S, 0.14 * S, 0.04 * S]], r: [0.018 * S, 0.013 * S, 0.010 * S] }
        ];
        for (const [idx, br] of coralBranches.entries()) {
            const cGeo = makeTaperedTube(br.pts, br.r, 10, 7);
            const cMesh = makeMesh(`turtle_coral_branch_${idx}`, cGeo, matCoral);
            cMesh.position.set(coralOrigin[0], coralOrigin[1], coralOrigin[2]);
            bodyPivot.add(cMesh);
            cGeo.dispose();

            const tip = br.pts[br.pts.length - 1];
            const polypGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
            const polypMesh = makeMesh(`turtle_coral_polyp_${idx}`, polypGeo, matGlow, false);
            polypMesh.position.set(coralOrigin[0] + tip[0], coralOrigin[1] + tip[1], coralOrigin[2] + tip[2]);
            bodyPivot.add(polypMesh);
        }

        const kelpGeo = makeTaperedTube([
            [-L.shellRx * 0.52, L.shellBaseY + 0.04 * S, -L.shellHalfL * 0.50],
            [-L.shellRx * 0.60, L.shellBaseY + 0.03 * S, -L.shellHalfL * 0.78],
            [-L.shellRx * 0.48, L.shellBaseY + 0.01 * S, -L.shellHalfL * 1.06]
        ], [0.022 * S, 0.018 * S, 0.008 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] });
        bodyPivot.add(makeMesh('turtle_kelp_ribbon', kelpGeo, matShell));
        kelpGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.headH * 0.56, L.headLen * 0.10], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.025 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('familiar_perch', bodyPivot, [0, L.shellTopY + 0.018 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(bodyPivot, { name: 'col_turtle_shell', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(finPivots.l, { name: 'col_flipper_l', type: 'box', parentNode: finPivots.l, layer: 'creature' });
    addAutoCollider(finPivots.r, { name: 'col_flipper_r', type: 'box', parentNode: finPivots.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}