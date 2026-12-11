// Asset: cobra | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Coiled King Cobra with flared 3D spectacle hood, articulated S-curve neck, hinged fanged jaw & skinned tail.

export const meta = {
    id: 'cobra',
    name: 'King Cobra',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['coiled_serpent', 'venom_strike', 'hood_flare'],
    sceneTags: ['cobra', 'snake', 'serpent', 'reptile', 'wildlife', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_jade', options: ['emerald_jade', 'golden_desert', 'obsidian_venom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hoodSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        strikeHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.60, max: 0.96, step: 0.06 },
        crestStyle: { type: 'select', group: 'structure', default: 'spectacle_hood', options: ['spectacle_hood', 'horned_viper', 'royal_diadem'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald King Cobra', values: { colorway: 'emerald_jade', accentColor: '', hoodSpread: 1.0, strikeHeight: 0.78, crestStyle: 'spectacle_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Asp', values: { colorway: 'golden_desert', accentColor: '', hoodSpread: 0.75, strikeHeight: 0.60, crestStyle: 'spectacle_hood', nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Royal Temple Cobra', values: { colorway: 'obsidian_venom', accentColor: '', hoodSpread: 1.30, strikeHeight: 0.96, crestStyle: 'royal_diadem', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Nocturnal Venom', values: { colorway: 'obsidian_venom', accentColor: '#00E5FF', hoodSpread: 1.15, strikeHeight: 0.84, crestStyle: 'horned_viper', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Horned Dune Viper', values: { colorway: 'golden_desert', accentColor: '#FF3B6B', hoodSpread: 1.20, strikeHeight: 0.88, crestStyle: 'horned_viper', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_scorpion', 'golden_scarab', 'temple_brazier', 'sand_dune_oasis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeTaperedTube, makeLoftSurface, makeRoundedBox, makeBeveledExtrude, makeFaceted,
        makeCreatureHeadLoft, buildCreatureFacialFeatures, evalCreatureHeadPoint,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_jade', 'golden_desert', 'obsidian_venom'], 'emerald_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hoodSpread = clamp(options.hoodSpread, 0.75, 1.30, 1.0);
    const strikeHeight = clamp(options.strikeHeight, 0.60, 0.96, 0.78);
    const crestStyle = pick(options.crestStyle, ['spectacle_hood', 'horned_viper', 'royal_diadem'], 'spectacle_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hoodSpread, strikeHeight, crestStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_jade: { body: '#2B6E4A', belly: '#EAD8A6', band: '#1A3B2B', metal: '#D4A24C', glow: '#7CFF3B', specBg: '#F6E8BE', specInk: '#172920' },
        golden_desert: { body: '#B87C38', belly: '#F4E3BC', band: '#5C381A', metal: '#D9A74A', glow: '#FF9E2C', specBg: '#FFF2D2', specInk: '#40220E' },
        obsidian_venom: { body: '#2D3140', belly: '#9DA4B8', band: '#171923', metal: '#C8A048', glow: '#00E5FF', specBg: '#DCE4F5', specInk: '#11131C' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilR: 0.088 * S,
        coilOuterR: 0.34 * S,
        neckH: strikeHeight * S,
        neckBaseY: 0.135 * S,
        neckBaseZ: 0.04 * S,
        hoodHalfW: 0.195 * hoodSpread * S,
        hoodH: strikeHeight * 0.56 * S,
        headLen: 0.255 * S,
        craniumW: 0.148 * S,
        craniumH: 0.112 * S,
        snoutW: 0.102 * S,
        snoutH: 0.072 * S,
        tailLen: 0.44 * S
    });

    const matBody = makeMat('mat_cobra_body', 'organic_skin', {
        color: pal.body, roughness: 0.40, metalness: 0.05, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_cobra_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBand = makeMat('mat_cobra_band', 'secondary_trim', {
        color: pal.band, roughness: 0.50, metalness: 0.04, microKind: 'scales'
    });
    const matMetal = makeMat('mat_cobra_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matFang = makeMat('mat_cobra_fang', 'secondary_trim', {
        color: '#F5EFE0', roughness: 0.22, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_cobra_gum', 'organic_skin', {
        color: '#8C3246', roughness: 0.36, metalness: 0.02
    });
    const matTongue = makeMat('mat_cobra_tongue', 'cloth_accent', {
        color: '#D9344E', roughness: 0.30, metalness: 0.02
    });
    const matGlow = makeMat('mat_cobra_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHoodDecal = makeCanvasDecal('mat_cobra_spectacle', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.48;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = pal.specBg;
        ctx.lineWidth = w * 0.075;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.21, cy + h * 0.02);
        ctx.quadraticCurveTo(cx, cy + h * 0.34, cx + w * 0.21, cy + h * 0.02);
        ctx.stroke();

        for (const sgn of [-1, 1]) {
            const ex = cx + sgn * w * 0.21;
            const ey = cy - h * 0.04;
            ctx.fillStyle = pal.specBg;
            ctx.beginPath();
            ctx.ellipse(ex, ey, w * 0.145, h * 0.165, sgn * 0.18, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = pal.specInk;
            ctx.beginPath();
            ctx.ellipse(ex, ey, w * 0.088, h * 0.105, sgn * 0.18, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = glowHex;
            ctx.beginPath();
            ctx.ellipse(ex, ey, w * 0.032, h * 0.042, sgn * 0.18, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = pal.specInk;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.17, cy + h * 0.07);
        ctx.quadraticCurveTo(cx, cy + h * 0.29, cx + w * 0.17, cy + h * 0.07);
        ctx.stroke();
    }, {
        size: 512, roughness: 0.46, metalness: 0.02, transparent: true,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cobra_body) matByName.mat_cobra_body.color.set(p.body);
        if (matByName.mat_cobra_belly) matByName.mat_cobra_belly.color.set(p.belly);
        if (matByName.mat_cobra_band) matByName.mat_cobra_band.color.set(p.band);
        if (matByName.mat_cobra_metal) matByName.mat_cobra_metal.color.set(p.metal);
        if (matByName.mat_cobra_glow) {
            matByName.mat_cobra_glow.color.set(g);
            setDayEmissive(matByName.mat_cobra_glow, g, 0.35);
            setNightEmissive(matByName.mat_cobra_glow, g, 1.65);
        }
        if (matByName.mat_cobra_spectacle) {
            setDayEmissive(matByName.mat_cobra_spectacle, '#000000', 0);
            setNightEmissive(matByName.mat_cobra_spectacle, g, 0.55);
        }
    });

    // ---- 1. Root & Coiled Ground Base ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-35, 35], z: [-15, 15] }
    }));

    const coilPts = [];
    const coilRadii = [];
    const coilSteps = 26;
    const totalTurns = 1.65;
    for (let i = 0; i <= coilSteps; i++) {
        const t = i / coilSteps;
        const ang = -Math.PI * 0.45 + t * totalTurns * Math.PI * 2;
        const rSpiral = (0.045 + t * 0.295) * S;
        const rTube = L.coilR * (0.96 - t * 0.38);
        const yPos = i === 0 ? L.neckBaseY + 0.02 * S : (rTube * 0.82 + (1 - t) * 0.042 * S);
        const xPos = Math.cos(ang) * rSpiral;
        const zPos = Math.sin(ang) * rSpiral * 0.92;
        coilPts.push([xPos, yPos, zPos]);
        coilRadii.push(rTube);
    }

    const coilGeo = makeTaperedTube(coilPts, coilRadii, 36, 10, {
        profile: 'round', aspect: 0.84, normalHint: [0, 1, 0], capEnds: true
    });
    const coilMesh = markNamedPart(makeMesh('cobra_coil_body', coilGeo, matBody));
    bodyPivot.add(coilMesh);
    coilGeo.dispose();

    const coilBellyPts = coilPts.slice(3, 24).map((p, idx) => [p[0] * 1.02, p[1] - coilRadii[idx + 3] * 0.34, p[2] * 1.02]);
    const coilBellyRadii = coilRadii.slice(3, 24).map(r => r * 0.58);
    const coilBellyGeo = makeTaperedTube(coilBellyPts, coilBellyRadii, 24, 8, {
        profile: 'd_trim', aspect: 0.65, normalHint: [0, -1, 0]
    });
    bodyPivot.add(makeMesh('cobra_coil_belly', coilBellyGeo, matBelly));
    coilBellyGeo.dispose();

    for (let i = 0; i < 10; i++) {
        const idx = 3 + i * 2;
        if (idx >= coilPts.length - 1) break;
        const p0 = coilPts[idx];
        const p1 = coilPts[idx + 1];
        const rCur = coilRadii[idx];
        const bandGeo = makeRoundedBox(rCur * 1.72, rCur * 0.68, rCur * 0.54, rCur * 0.16, { segments: 2, smoothness: 2.3 });
        const band = makeMesh(`cobra_coil_band_${i + 1}`, bandGeo, matBand);
        band.position.set(p0[0], p0[1] + rCur * 0.56, p0[2]);
        band.rotation.y = Math.atan2(p1[0] - p0[0], p1[2] - p0[2]) + (rand() - 0.5) * 0.06;
        bodyPivot.add(band);
        bandGeo.dispose();
    }

    // ---- 2. Articulated S-Curve Neck & Flared 3D Spectacle Hood ----
    const neckPivot = markNamedPart(makeBonePivot('neck_pivot', bodyPivot, [0, L.neckBaseY, L.neckBaseZ], {
        role: 'neck_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 30], y: [-40, 40], z: [-25, 25] }
    }));

    const neckPts = [
        [0, -0.025 * S, -0.01 * S],
        [0, L.neckH * 0.28, -0.085 * S],
        [0, L.neckH * 0.62, -0.045 * S],
        [0, L.neckH * 0.88, 0.045 * S],
        [0, L.neckH, 0.105 * S]
    ];
    const neckRadii = [0.084 * S, 0.072 * S, 0.064 * S, 0.056 * S, 0.050 * S];
    const neckRig = makeSkinnedTube('cobra_neck_body', neckPts, neckRadii, matBody, {
        boneCount: 3, bonePrefix: 'neck', parent: neckPivot, tubularSeg: 18, radialSeg: 10
    });
    for (let i = 1; i < neckRig.bones.length; i++) {
        registerJoint(neckRig.bones[i], {
            role: 'neck_sway', kind: 'skinned_bone', order: 'YXZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 25], y: [-30, 30], z: [-18, 18] }
        });
    }

    const hoodHost = neckRig.bones[1];
    const hoodPath = [
        [0, -L.hoodH * 0.44, -0.035 * S],
        [0, -L.hoodH * 0.18, -0.025 * S],
        [0, L.hoodH * 0.10, -0.005 * S],
        [0, L.hoodH * 0.36, 0.025 * S],
        [0, L.hoodH * 0.56, 0.058 * S]
    ];
    const hoodProfile = [
        [-1.0, -0.18], [-0.72, 0.38], [-0.32, 0.72], [0.0, 0.82],
        [0.32, 0.72], [0.72, 0.38], [1.0, -0.18],
        [0.68, -0.58], [0.28, -0.74], [0.0, -0.78], [-0.28, -0.74], [-0.68, -0.58]
    ];
    const hoodStations = [
        { t: 0.0, profile: hoodProfile, scaleX: 0.074 * S, scaleY: 0.052 * S },
        { t: 0.26, profile: hoodProfile, scaleX: L.hoodHalfW * 0.82, scaleY: 0.044 * S },
        { t: 0.56, profile: hoodProfile, scaleX: L.hoodHalfW, scaleY: 0.040 * S },
        { t: 0.82, profile: hoodProfile, scaleX: L.hoodHalfW * 0.76, scaleY: 0.036 * S },
        { t: 1.0, profile: hoodProfile, scaleX: 0.058 * S, scaleY: 0.032 * S }
    ];
    const hoodGeo = makeLoftSurface(hoodPath, hoodStations, {
        tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: true
    });
    const hoodMesh = markNamedPart(makeMesh('cobra_hood_shield', hoodGeo, matBody));
    hoodHost.add(hoodMesh);
    hoodGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rimPts = [
            [sgn * 0.068 * S, -L.hoodH * 0.42, -0.032 * S],
            [sgn * L.hoodHalfW * 0.80, -L.hoodH * 0.16, -0.020 * S],
            [sgn * L.hoodHalfW * 0.99, L.hoodH * 0.10, -0.002 * S],
            [sgn * L.hoodHalfW * 0.74, L.hoodH * 0.36, 0.028 * S],
            [sgn * 0.055 * S, L.hoodH * 0.54, 0.056 * S]
        ];
        const rimGeo = makeTaperedTube(rimPts, [0.014 * S, 0.018 * S, 0.020 * S, 0.016 * S, 0.012 * S], 14, 7);
        hoodHost.add(makeMesh(`cobra_hood_rim_${side}`, rimGeo, matBand));
        rimGeo.dispose();
    }

    for (let i = 0; i < 7; i++) {
        const u = i / 6;
        const yRib = (-0.34 + u * 0.76) * L.hoodH;
        const zRib = (-0.024 + u * 0.072) * S + 0.034 * S;
        const halfSpan = L.hoodHalfW * (0.48 + Math.sin(u * Math.PI) * 0.42);
        const ribPts = [
            [-halfSpan * 0.82, yRib - 0.008 * S, zRib - 0.016 * S],
            [0, yRib, zRib + 0.004 * S],
            [halfSpan * 0.82, yRib - 0.008 * S, zRib - 0.016 * S]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.011 * S, 0.016 * S, 0.011 * S], 10, 6, {
            profile: 'd_trim', normalHint: [0, 0, 1]
        });
        hoodHost.add(makeMesh(`cobra_ventral_scute_${i + 1}`, ribGeo, matBelly));
        ribGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const spotGeo = makeRoundedBox(0.038 * S, 0.028 * S, 0.014 * S, 0.006 * S, { segments: 2 });
        const spot = makeMesh(`cobra_throat_spot_${side}`, spotGeo, matBand);
        spot.position.set(sgn * L.hoodHalfW * 0.48, -L.hoodH * 0.02, 0.026 * S);
        spot.rotation.y = sgn * 0.22;
        hoodHost.add(spot);
        spotGeo.dispose();
    }

    mountSurfaceDecal('cobra_hood_spectacle', hoodMesh, matHoodDecal, [L.hoodHalfW * 1.48, L.hoodH * 0.56], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: hoodHost
    });

    // ---- 3. Sculpted Viper Head, Hinged Jaw, Venom Fangs & Forked Tongue ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRig.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 30], y: [-45, 45], z: [-20, 20] }
    }));

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.014 * S,
        browRidge: 0.14,
        orbitIndent: 0.10,
        cheekboneFlare: 0.12
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('cobra_head', headGeo, matBody));
    headPivot.add(headMesh);
    headGeo.dispose();

    const face = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matBody, trim: matBelly, horn: matFang, gum: matGum, teeth: matFang, tongue: matTongue },
        { archetypeRole: 'draconic', irisColor: glowHex, pupilShape: 'slit', jawOpenRatio: 0.34, hasArticulatedJaw: true, fangPairs: 1 }
    );

    // Crown occipital scale plates (top-down silhouette polish)
    const crownSpecs = [
        { name: 'cobra_crown_plate_c', pos: [0, L.craniumH * 0.45, L.headLen * 0.18], size: [0.056 * S, 0.018 * S, 0.088 * S], rotY: 0 },
        { name: 'cobra_crown_plate_l', pos: [0.040 * S, L.craniumH * 0.41, L.headLen * 0.06], size: [0.044 * S, 0.016 * S, 0.072 * S], rotY: 0.22 },
        { name: 'cobra_crown_plate_r', pos: [-0.040 * S, L.craniumH * 0.41, L.headLen * 0.06], size: [0.044 * S, 0.016 * S, 0.072 * S], rotY: -0.22 }
    ];
    for (const cs of crownSpecs) {
        const g = makeRoundedBox(cs.size[0], cs.size[1], cs.size[2], 0.006 * S, { segments: 2, smoothness: 2.3 });
        const m = makeMesh(cs.name, g, matBand);
        m.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        m.rotation.y = cs.rotY;
        headPivot.add(m);
        g.dispose();
    }

    // Twin enlarged curved upper venom fangs + glowing venom droplets
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fangPts = [
            [sgn * 0.026 * S, -0.008 * S, L.headLen * 0.62],
            [sgn * 0.027 * S, -0.036 * S, L.headLen * 0.65],
            [sgn * 0.025 * S, -0.060 * S, L.headLen * 0.61]
        ];
        const fangGeo = makeTaperedTube(fangPts, [0.0085 * S, 0.006 * S, 0.002 * S], 8, 6);
        headPivot.add(makeMesh(`cobra_venom_fang_${side}`, fangGeo, matFang));
        fangGeo.dispose();

        const dropGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
        const drop = makeMesh(`cobra_venom_drop_${side}`, dropGeo, matGlow, false);
        drop.position.set(sgn * 0.025 * S, -0.064 * S, L.headLen * 0.61);
        drop.scale.set(0.75, 1.35, 0.75);
        headPivot.add(drop);
        dropGeo.dispose();
    }

    // Flicking forked tongue inside hinged jaw
    const tongueHost = face?.jawPivot || headPivot;
    const tonguePivot = markNamedPart(mountPivotAtLocal('tongue_pivot', tongueHost, [0, -0.012 * S, L.headLen * 0.36], {
        role: 'tongue_flick', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] }
    }));
    const tStemGeo = makeTaperedTube([[0, 0, 0], [0, -0.005 * S, 0.075 * S], [0, 0.004 * S, 0.145 * S]], [0.006 * S, 0.0048 * S, 0.0038 * S], 8, 6);
    tonguePivot.add(makeMesh('cobra_tongue_stem', tStemGeo, matTongue));
    tStemGeo.dispose();
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const forkGeo = makeTaperedTube([[0, 0.004 * S, 0.140 * S], [sgn * 0.018 * S, 0.008 * S, 0.185 * S], [sgn * 0.030 * S, 0.002 * S, 0.215 * S]], [0.0035 * S, 0.0025 * S, 0.0014 * S], 6, 5);
        tonguePivot.add(makeMesh(`cobra_tongue_fork_${side}`, forkGeo, matTongue));
        forkGeo.dispose();
    }

    // ---- 4. Structure Knob Variants (`crestStyle`) ----
    if (crestStyle === 'horned_viper') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const browPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 48, -0.006 * S);
            const hornPts = [
                browPt,
                [browPt[0] + sgn * 0.022 * S, browPt[1] + 0.044 * S, browPt[2] - 0.028 * S],
                [browPt[0] + sgn * 0.036 * S, browPt[1] + 0.078 * S, browPt[2] - 0.072 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.015 * S, 0.010 * S, 0.003 * S], 8, 6);
            headPivot.add(makeMesh(`cobra_brow_horn_${side}`, hornGeo, matFang));
            hornGeo.dispose();
        }
        for (let i = 0; i < 4; i++) {
            const u = i / 3;
            const spGeo = makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.046 * S, 5));
            const sp = makeMesh(`cobra_dorsal_spine_${i + 1}`, spGeo, matFang);
            sp.position.set(0, (-0.28 + u * 0.62) * L.hoodH, -0.048 * S + u * 0.065 * S);
            sp.rotation.x = -Math.PI * 0.56;
            hoodHost.add(sp);
            spGeo.dispose();
        }
    } else if (crestStyle === 'royal_diadem') {
        const diademPts = [
            [-0.062 * S, 0], [-0.048 * S, 0.044 * S], [-0.022 * S, 0.026 * S],
            [0, 0.072 * S], [0.022 * S, 0.026 * S], [0.048 * S, 0.044 * S], [0.062 * S, 0]
        ];
        const diademGeo = makeBeveledExtrude(diademPts, 0.018 * S, 0.004 * S, { cornerRadius: 0.003 * S });
        const diadem = makeMesh('cobra_royal_diadem', diademGeo, matMetal);
        diadem.position.set(0, L.craniumH * 0.42, L.headLen * 0.16);
        diadem.rotation.x = -0.18;
        headPivot.add(diadem);
        diademGeo.dispose();

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        const gem = makeMesh('cobra_diadem_gem', gemGeo, matGlow, false);
        gem.position.set(0, L.craniumH * 0.42 + 0.032 * S, L.headLen * 0.16 + 0.012 * S);
        gem.scale.set(0.85, 1.25, 0.65);
        headPivot.add(gem);
        gemGeo.dispose();

        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            collarPts.push([Math.cos(a) * 0.088 * S, -0.008 * S, Math.sin(a) * 0.082 * S]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 7, { closed: true });
        const collar = makeMesh('cobra_royal_collar', collarGeo, matMetal);
        collar.position.set(0, L.neckH * 0.18, -0.055 * S);
        collar.rotation.x = 0.22;
        neckPivot.add(collar);
        collarGeo.dispose();

        // Asymmetric hanging temple charm on right side of collar
        const charmGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const charm = makeMesh('cobra_collar_charm', charmGeo, matMetal);
        charm.position.set(-0.078 * S, L.neckH * 0.14, -0.015 * S);
        charm.scale.set(0.8, 1.3, 0.55);
        neckPivot.add(charm);
        charmGeo.dispose();
    }

    // ---- 5. Skinned Whip Tail (`tail_pivot -> tail_1..4_bone`) ----
    const tailAnchor = coilPts[coilPts.length - 1];
    const rTailBase = coilRadii[coilRadii.length - 1];
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, tailAnchor, {
        role: 'tail_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-15, 25], y: [-40, 40] }
    }));

    const tailPts = [
        [0, 0, -0.015 * S],
        [0.10 * S, -0.008 * S, -0.10 * S],
        [0.24 * S, 0.015 * S, -0.14 * S],
        [0.36 * S, 0.068 * S, -0.08 * S],
        [0.42 * S, 0.135 * S, 0.01 * S]
    ];
    const tailRadii = [rTailBase * 0.96, rTailBase * 0.74, rTailBase * 0.50, rTailBase * 0.28, 0.008 * S];
    const tailRig = makeSkinnedTube('cobra_tail', tailPts, tailRadii, matBody, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 16, radialSeg: 8
    });
    for (let i = 1; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_sway', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-15, 25], y: [-40, 40] }
        });
    }

    for (let i = 0; i < 3; i++) {
        const b = tailRig.bones[i + 1];
        const rBand = tailRadii[i + 1] * 1.04;
        const tbGeo = makeRoundedBox(rBand * 1.45, rBand * 0.95, rBand * 1.45, rBand * 0.25, { segments: 2 });
        const tb = makeMesh(`cobra_tail_band_${i + 1}`, tbGeo, matBand);
        tb.position.set(0, rBand * 0.25, 0);
        b.add(tb);
        tbGeo.dispose();
    }

    // ---- 6. Sockets, Colliders & Finalize ----
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, L.headLen * 0.10], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.70], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(coilMesh, { name: 'col_cobra_coil', type: 'box', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider([hoodMesh, headMesh], { name: 'col_cobra_hood', type: 'box', parentNode: neckPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}