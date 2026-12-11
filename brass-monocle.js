// Asset: brass_monocle | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Victorian detective monocle with contoured gallery rest, flip-up magnifying loupe, and skinned hanging chain.
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point

export const meta = {
    id: 'brass_monocle',
    name: 'Brass Detective Monocle',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'flip_magnifier', 'hanging_chain'],
    sceneTags: ['monocle', 'eyewear', 'wearable', 'victorian', 'detective', 'steampunk', 'face_wear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_brass', options: ['vintage_brass', 'obsidian_arcane', 'silver_clockwork'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasChain: { type: 'boolean', group: 'structure', default: true },
        hasLoupeLens: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Brass Detective', values: { colorway: 'vintage_brass', fitClearance: 1.0, openAmount: 0.0, hasChain: true, hasLoupeLens: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Rim Only', values: { colorway: 'vintage_brass', fitClearance: 0.9, openAmount: 0.0, hasChain: false, hasLoupeLens: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Clockwork Loupe Open', values: { colorway: 'silver_clockwork', fitClearance: 1.15, openAmount: 0.75, hasChain: true, hasLoupeLens: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Arcane Night Reticle', values: { colorway: 'obsidian_arcane', fitClearance: 1.05, openAmount: 0.25, hasChain: true, hasLoupeLens: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Chain Monocle', values: { colorway: 'silver_clockwork', fitClearance: 1.0, openAmount: 0.0, hasChain: true, hasLoupeLens: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['victorian_top_hat', 'brass_pocket_watch', 'detective_magnifying_glass', 'steampunk_aviator_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, makeBonePivot,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_brass', 'obsidian_arcane', 'silver_clockwork'], 'vintage_brass');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasChain = options.hasChain !== undefined ? Boolean(options.hasChain) : true;
    const hasLoupeLens = options.hasLoupeLens !== undefined ? Boolean(options.hasLoupeLens) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasChain, hasLoupeLens, nightMode, scale: S });

    const PALETTES = {
        vintage_brass: { metal: '#D4A24C', trim: '#3A414A', leather: '#5A3A22', cord: '#6E4726', glass: '#8FD3F4', accent: '#FF9E2C' },
        obsidian_arcane: { metal: '#3A414A', trim: '#2E333B', leather: '#4B2838', cord: '#523244', glass: '#7BC8F6', accent: '#00E5FF' },
        silver_clockwork: { metal: '#B8C4D0', trim: '#525964', leather: '#4D3B2C', cord: '#2F486E', glass: '#A8E2FA', accent: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_brass;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        bridgeZ: Math.max(0.020, clr.bridgeZ || 0.024) * S,
        eyeX: 0.068 * S * fitClearance,
        rLens: 0.056 * S,
        bezelW: 0.013 * S,
        bezelD: 0.020 * S,
        rLoupe: 0.039 * S,
        loupeBezelW: 0.010 * S,
        loupeBezelD: 0.014 * S,
        hingeY: (0.056 + 0.013 * 0.92) * S,
        hingeZ: (Math.max(0.020, clr.bridgeZ || 0.024) + 0.008) * S,
        chainDrop: 0.25 * S,
        chainOutX: 0.048 * S,
        rRivet: 0.0038 * S,
        openRad: openAmount * (88 * Math.PI / 180)
    });

    const matMetal = makeMat('mat_monocle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_monocle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matLeather = makeMat('mat_monocle_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCord = makeMat('mat_monocle_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.70, metalness: 0.08, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_monocle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGem = makeMat('mat_monocle_gem', 'emissive_core', {
        color: pal.accent, roughness: 0.12, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalReticle = makeCanvasDecal('decal_monocle_reticle', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 3;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.62 : r * 0.76;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
            ctx.stroke();
        }
        ctx.globalAlpha = 0.65;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillStyle = pal.accent;
        ctx.textAlign = 'center';
        ctx.fillText('3.5x', cx, cy + r * 0.68, w * 0.36);
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.22, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.25 : 0.15,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const decalHallmark = makeCanvasDecal('decal_clasp_hallmark', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A2118';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.font = 'bold 58px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M', cx, cy + 4, w * 0.52);
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.35, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
        if (matByName.mat_monocle_metal) matByName.mat_monocle_metal.color.set(p.metal);
        if (matByName.mat_monocle_trim) matByName.mat_monocle_trim.color.set(p.trim);
        if (matByName.mat_monocle_leather) matByName.mat_monocle_leather.color.set(p.leather);
        if (matByName.mat_monocle_cord) matByName.mat_monocle_cord.color.set(p.cord);
        if (matByName.mat_monocle_glass) matByName.mat_monocle_glass.color.set(p.glass);
        if (matByName.mat_monocle_gem) {
            matByName.mat_monocle_gem.color.set(p.accent);
            setDayEmissive(matByName.mat_monocle_gem, p.accent, 0.22);
            setNightEmissive(matByName.mat_monocle_gem, p.accent, 1.45);
        }
        if (matByName.decal_monocle_reticle) {
            setDayEmissive(matByName.decal_monocle_reticle, p.accent, 0.15);
            setNightEmissive(matByName.decal_monocle_reticle, p.accent, 1.25);
        }
    });

    const segRing = lodSeg(32, 18);
    const rOuter = L.rLens + L.bezelW;
    const halfD = L.bezelD * 0.5;
    const outerBezelGeo = makeLatheProfile([
        [L.rLens, -halfD * 0.85],
        [L.rLens + L.bezelW * 0.25, -halfD],
        [rOuter - 0.0025 * S, -halfD],
        [rOuter, -halfD * 0.65],
        [rOuter + 0.0022 * S, -halfD * 0.25],
        [rOuter + 0.0022 * S, halfD * 0.25],
        [rOuter, halfD * 0.65],
        [rOuter - 0.0025 * S, halfD],
        [L.rLens + L.bezelW * 0.25, halfD],
        [L.rLens, halfD * 0.85],
        [L.rLens, -halfD * 0.85]
    ], segRing, null, 38);
    outerBezelGeo.rotateX(Math.PI * 0.5);
    const bezelOuter = markNamedPart(makeMesh('monocle_bezel_outer', outerBezelGeo, matMetal));
    bezelOuter.position.set(L.eyeX, 0, L.bridgeZ);
    animGroup.add(bezelOuter);

    const innerRimGeo = makeLatheProfile([
        [L.rLens - 0.003 * S, -halfD * 0.55],
        [L.rLens + 0.002 * S, -halfD * 0.55],
        [L.rLens + 0.002 * S, halfD * 0.55],
        [L.rLens - 0.003 * S, halfD * 0.55],
        [L.rLens - 0.003 * S, -halfD * 0.55]
    ], segRing, null, 40);
    innerRimGeo.rotateX(Math.PI * 0.5);
    const bezelInner = makeMesh('monocle_bezel_inner_rim', innerRimGeo, matTrim);
    bezelInner.position.set(L.eyeX, 0, L.bridgeZ);
    animGroup.add(bezelInner);

    const lensGeo = makeLatheProfile([
        [0, -0.0042 * S],
        [L.rLens * 0.55, -0.0036 * S],
        [L.rLens * 0.99, -0.0018 * S],
        [L.rLens * 0.99, 0.0018 * S],
        [L.rLens * 0.55, 0.0048 * S],
        [0, 0.0058 * S]
    ], segRing, null, 60);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensMesh = markNamedPart(makeMesh('monocle_lens_glass', lensGeo, matGlass, false));
    lensMesh.position.set(L.eyeX, 0, L.bridgeZ);
    animGroup.add(lensMesh);

    mountSurfaceDecal('monocle_reticle_decal', lensMesh, decalReticle, [L.rLens * 1.72, L.rLens * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const bridgePts = [
        [-0.006 * S, -0.002 * S, L.bridgeZ - 0.008 * S],
        [0.006 * S, 0.008 * S, L.bridgeZ - 0.002 * S],
        [L.eyeX - L.rLens - L.bezelW * 0.45, 0.006 * S, L.bridgeZ]
    ];
    const noseBridge = markNamedPart(makeMesh('nose_bridge_arch', makeTaperedTube(bridgePts, [0.0055 * S, 0.0065 * S, 0.006 * S], 12, 8), matMetal));
    animGroup.add(noseBridge);

    const nosePadBracket = makeMesh('nose_pad_bracket', makeRoundedBox(0.014 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.4), matTrim);
    nosePadBracket.position.set(-0.003 * S, -0.003 * S, L.bridgeZ - 0.011 * S);
    const nosePad = markNamedPart(makeMesh('nose_pad_cushion', makeRoundedBox(0.016 * S, 0.024 * S, 0.009 * S, 0.004 * S, 2, 2.5), matLeather));
    nosePad.position.set(-0.004 * S, -0.004 * S, L.bridgeZ - 0.016 * S);
    animGroup.add(nosePadBracket, nosePad);

    const browArcPts = [];
    const cheekArcPts = [];
    for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const aTop = (Math.PI * 0.25) + t * (Math.PI * 0.50);
        const aBot = -(Math.PI * 0.25) - t * (Math.PI * 0.50);
        const rGal = L.rLens + L.bezelW * 0.42;
        const zGal = L.bridgeZ - L.bezelD * 0.5 - 0.012 * S;
        browArcPts.push([L.eyeX + Math.cos(aTop) * rGal, Math.sin(aTop) * rGal, zGal]);
        cheekArcPts.push([L.eyeX + Math.cos(aBot) * rGal, Math.sin(aBot) * rGal, zGal]);
    }
    const browGallery = markNamedPart(makeMesh('brow_gallery_arc', makeTaperedTube(browArcPts, [0.0038 * S, 0.0052 * S, 0.0038 * S], 12, 8), matMetal));
    const cheekGallery = markNamedPart(makeMesh('cheek_gallery_arc', makeTaperedTube(cheekArcPts, [0.0038 * S, 0.0052 * S, 0.0038 * S], 12, 8), matMetal));
    animGroup.add(browGallery, cheekGallery);

    const rPost = L.rLens + L.bezelW * 0.42;
    const zGalPost = L.bridgeZ - L.bezelD * 0.5 - 0.012 * S;
    makeStrutBetween('gallery_post_top', [L.eyeX, rPost, L.bridgeZ - halfD * 0.4], [L.eyeX, rPost, zGalPost], 0.0036 * S, matTrim, { embed: 0.004 * S, parent: animGroup });
    makeStrutBetween('gallery_post_bot', [L.eyeX, -rPost, L.bridgeZ - halfD * 0.4], [L.eyeX, -rPost, zGalPost], 0.0036 * S, matTrim, { embed: 0.004 * S, parent: animGroup });

    const crownFinial = markNamedPart(makeMesh('bezel_crown_finial', makeRoundedBox(0.024 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.5), matMetal));
    crownFinial.position.set(L.eyeX, L.rLens + L.bezelW * 0.85, L.bridgeZ);
    animGroup.add(crownFinial);

    const sideLug = markNamedPart(makeMesh('bezel_side_lug', makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4), matMetal));
    sideLug.position.set(L.eyeX + L.rLens + L.bezelW * 0.85, -0.002 * S, L.bridgeZ);
    animGroup.add(sideLug);

    const swivelGeo = new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 8, 16);
    swivelGeo.rotateY(Math.PI * 0.5);
    const swivelRing = makeMesh('bezel_swivel_ring', swivelGeo, matMetal);
    swivelRing.position.set(L.eyeX + L.rLens + L.bezelW * 1.45, -0.004 * S, L.bridgeZ);
    animGroup.add(swivelRing);

    const rivetAngles = [Math.PI * 0.22, Math.PI * 0.78, -Math.PI * 0.22, -Math.PI * 0.78];
    for (const [idx, ang] of rivetAngles.entries()) {
        const rv = makeMesh(`bezel_rivet_${idx + 1}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matTrim);
        rv.position.set(
            L.eyeX + Math.cos(ang) * (L.rLens + L.bezelW * 0.58),
            Math.sin(ang) * (L.rLens + L.bezelW * 0.58),
            L.bridgeZ + halfD * 0.82
        );
        animGroup.add(rv);
    }

    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [L.eyeX, L.hingeY, L.hingeZ], {
        role: 'visor_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [-L.openRad, 0, 0], pos: [0, 0, 0] });

    const hingeGeo = makeLatheProfile([
        [0, -0.015 * S], [0.0062 * S, -0.015 * S], [0.0072 * S, -0.012 * S],
        [0.0072 * S, 0.012 * S], [0.0062 * S, 0.015 * S], [0, 0.015 * S]
    ], 14, null, 35);
    hingeGeo.rotateZ(Math.PI * 0.5);
    frameFlipOffset.add(markNamedPart(makeMesh('hinge_barrel', hingeGeo, matTrim)));

    if (hasLoupeLens) {
        const loupeDropY = -L.hingeY;
        const loupeZ = 0.014 * S;
        makeStrutBetween('loupe_arm', [0, 0, 0], [0, loupeDropY + L.rLoupe + L.loupeBezelW * 0.4, loupeZ], 0.0046 * S, matMetal, { embed: 0.004 * S, parent: frameFlipOffset });

        const rLoupeOut = L.rLoupe + L.loupeBezelW;
        const halfLD = L.loupeBezelD * 0.5;
        const loupeRingGeo = makeLatheProfile([
            [L.rLoupe, -halfLD * 0.85],
            [rLoupeOut - 0.002 * S, -halfLD],
            [rLoupeOut, -halfLD * 0.55],
            [rLoupeOut, halfLD * 0.55],
            [rLoupeOut - 0.002 * S, halfLD],
            [L.rLoupe, halfLD * 0.85],
            [L.rLoupe, -halfLD * 0.85]
        ], lodSeg(28, 16), null, 38);
        loupeRingGeo.rotateX(Math.PI * 0.5);
        const loupeBezel = markNamedPart(makeMesh('loupe_bezel', loupeRingGeo, matMetal));
        loupeBezel.position.set(0, loupeDropY, loupeZ);
        frameFlipOffset.add(loupeBezel);

        const loupeLensGeo = makeLatheProfile([
            [0, -0.0048 * S],
            [L.rLoupe * 0.60, -0.0038 * S],
            [L.rLoupe * 0.99, -0.0014 * S],
            [L.rLoupe * 0.99, 0.0014 * S],
            [L.rLoupe * 0.60, 0.0052 * S],
            [0, 0.0068 * S]
        ], lodSeg(24, 14), null, 60);
        loupeLensGeo.rotateX(Math.PI * 0.5);
        const loupeLens = markNamedPart(makeMesh('loupe_lens_glass', loupeLensGeo, matGlass, false));
        loupeLens.position.set(0, loupeDropY, loupeZ);
        frameFlipOffset.add(loupeLens);

        const cogPts = makeCogPoints(10, 0.011 * S, 0.0085 * S, 0.46);
        const knobGeo = makeBeveledExtrude(cogPts, 0.009 * S, 0.0018 * S, { axis: 'z', bevelSegments: 2 });
        const focusKnob = markNamedPart(makeMesh('loupe_focus_knob', knobGeo, matMetal));
        focusKnob.position.set(rLoupeOut + 0.004 * S, loupeDropY, loupeZ);
        frameFlipOffset.add(focusKnob);

        const loupeGem = makeMesh('loupe_accent_gem', makeFaceted(new THREE.OctahedronGeometry(0.0062 * S, 0)), matGem, false);
        loupeGem.position.set(rLoupeOut + 0.004 * S, loupeDropY, loupeZ + 0.0065 * S);
        frameFlipOffset.add(loupeGem);
    } else {
        const browTab = markNamedPart(makeMesh('brow_crest_tab', makeRoundedBox(0.032 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4), matMetal));
        browTab.position.set(0, 0.008 * S, 0.004 * S);
        frameFlipOffset.add(browTab);
    }

    if (hasChain) {
        const chainStart = [L.eyeX + L.rLens + L.bezelW * 1.45, -0.012 * S, L.bridgeZ];
        const chainPivot = markNamedPart(makeBonePivot('chain_pivot', animGroup, chainStart, {
            role: 'chain_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-30, 30] }
        }));
        const chainPts = [
            [0, 0, 0],
            [L.chainOutX * 0.45, -L.chainDrop * 0.34, -0.010 * S],
            [L.chainOutX * 0.85, -L.chainDrop * 0.70, -0.018 * S],
            [L.chainOutX * 0.65, -L.chainDrop, -0.014 * S]
        ];
        const chainRig = makeSkinnedTube('monocle_chain_cord', chainPts, [0.0042 * S, 0.0038 * S, 0.0038 * S, 0.0044 * S], matCord, {
            boneCount: 3, bonePrefix: 'chain', parent: chainPivot, pinRoot: true, tubularSeg: 18, radialSeg: 8
        });

        const tipPos = chainRig.tipLocalPos;
        const claspCollar = makeMesh('lapel_clasp_collar', makeRoundedBox(0.016 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4), matMetal);
        claspCollar.position.set(tipPos[0], tipPos[1] - 0.004 * S, tipPos[2]);
        const claspBody = markNamedPart(makeMesh('lapel_clasp_body', makeRoundedBox(0.034 * S, 0.044 * S, 0.014 * S, 0.005 * S, 2, 2.5), matMetal));
        claspBody.position.set(tipPos[0], tipPos[1] - 0.028 * S, tipPos[2]);
        const claspBack = makeMesh('lapel_clasp_pin', makeRoundedBox(0.016 * S, 0.032 * S, 0.008 * S, 0.003 * S, 2, 2.4), matLeather);
        claspBack.position.set(tipPos[0], tipPos[1] - 0.028 * S, tipPos[2] - 0.009 * S);
        const claspGem = makeMesh('lapel_clasp_gem', makeFaceted(new THREE.OctahedronGeometry(0.0068 * S, 0)), matGem, false);
        claspGem.position.set(tipPos[0], tipPos[1] - 0.004 * S, tipPos[2] + 0.0085 * S);
        chainRig.tipBone.add(claspCollar, claspBody, claspBack, claspGem);

        mountSurfaceDecal('lapel_hallmark_decal', claspBody, decalHallmark, [0.026 * S, 0.026 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: chainRig.tipBone
        });

        addCollider({
            name: 'col_monocle_chain', type: 'capsule', parentNode: chainPivot,
            center: [L.chainOutX * 0.55, -L.chainDrop * 0.55, -0.012 * S],
            radius: 0.024 * S, height: L.chainDrop * 1.15, axis: 'y', layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_monocle_frame', type: 'box', parentNode: animGroup,
        center: [L.eyeX * 0.6, 0, L.bridgeZ],
        halfExtents: [(L.eyeX + L.rLens + L.bezelW * 1.6) * 0.65, L.rLens + L.bezelW * 1.4, L.bezelD * 1.6],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}