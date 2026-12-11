// Asset: gang_graffiti_brick_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.0m grid-locked urban brick wall with layered street-art decals & alley props)
// Rig: static_diorama | Pivot: bottom-center | Align: locked

export const meta = {
    id: 'gang_graffiti_brick_wall',
    name: 'Gang Graffiti Brick Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'urban_street_art'],
    sceneTags: ['urban', 'brick', 'wall', 'graffiti', 'street_art', 'alley', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_brick', options: ['red_brick', 'soot_alley', 'ochre_metro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'concrete_coping', options: ['concrete_coping', 'chain_fence_top', 'conduit_pipes'] },
        hasAlleyProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Red Brick Alley Wall', values: { colorway: 'red_brick', accentColor: '', wallHeight: 3.0, topTrimStyle: 'concrete_coping', hasAlleyProps: true, nightMode: false } },
        compact_min: { label: 'Low Bare Brick Wall', values: { colorway: 'red_brick', accentColor: '', wallHeight: 2.6, topTrimStyle: 'concrete_coping', hasAlleyProps: false, nightMode: false } },
        grand_max: { label: 'Tall Fenced Alley Wall', values: { colorway: 'soot_alley', accentColor: '#00E5FF', wallHeight: 3.4, topTrimStyle: 'chain_fence_top', hasAlleyProps: true, nightMode: false } },
        night_or_state: { label: 'Night Floodlit Wall', values: { colorway: 'soot_alley', accentColor: '#FF3B6B', wallHeight: 3.0, topTrimStyle: 'conduit_pipes', hasAlleyProps: true, nightMode: true } },
        alt_silhouette: { label: 'Ochre Metro Fence Wall', values: { colorway: 'ochre_metro', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'chain_fence_top', hasAlleyProps: false, nightMode: false } }
    },
    relatedAssets: ['alley_chainlink_gate', 'street_dumpster_prop', 'neon_alley_lamp_post', 'concrete_jersey_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_brick', 'soot_alley', 'ochre_metro'], 'red_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['concrete_coping', 'chain_fence_top', 'conduit_pipes'], 'concrete_coping');
    const hasAlleyProps = options.hasAlleyProps !== undefined ? Boolean(options.hasAlleyProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasAlleyProps, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        red_brick: {
            brick: '#9B483A', brickAlt: '#7D372B', concrete: '#7D838C',
            trimDark: '#434952', metal: '#5C6570', crate: '#2F6FD6',
            sprayA: '#FF3B6B', sprayB: '#00E5FF', lamp: '#FF9E2C'
        },
        soot_alley: {
            brick: '#5B514E', brickAlt: '#463E3C', concrete: '#676D75',
            trimDark: '#32373F', metal: '#4D555F', crate: '#C93B4B',
            sprayA: '#00E5FF', sprayB: '#FF9E2C', lamp: '#FF9E2C'
        },
        ochre_metro: {
            brick: '#B07B4A', brickAlt: '#8E6037', concrete: '#8A867C',
            trimDark: '#47433E', metal: '#626A73', crate: '#3B8C5A',
            sprayA: '#FF9E2C', sprayB: '#FF3B6B', lamp: '#FFF0B8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_brick;
    const sprayPrimary = resolveHex(accentColor, pal.sprayA);
    const spraySecondary = pal.sprayB;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.36,
        copingBaseH: 0.11,
        copingCapH: 0.07,
        copingTotalH: 0.18,
        shaftH: wallHeight - 0.36 - 0.18,
        shaftCenterY: 0.36 + (wallHeight - 0.36 - 0.18) * 0.5,
        fenceH: 0.58,
        crateW: 0.36,
        crateH: 0.30,
        crateD: 0.34,
        smooth: roleProfile.smoothness || 2.4
    });

    const matBrick = makeMat('mat_wall_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matBrickAlt = makeMat('mat_wall_brick_alt', 'stone_mineral', {
        color: pal.brickAlt, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matConcrete = makeMat('mat_wall_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matDarkTrim = makeMat('mat_wall_dark_trim', 'metal_hardware', {
        color: pal.trimDark, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_wall_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrate = makeMat('mat_alley_crate', 'primary_surface', {
        color: pal.crate, roughness: 0.46, metalness: 0.04
    });
    const matCanBody = makeMat('mat_spray_can', 'metal_hardware', {
        color: '#DCE3EC', roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCapA = makeMat('mat_cap_a', 'cloth_accent', {
        color: sprayPrimary, roughness: 0.38, metalness: 0.06
    });
    const matCapB = makeMat('mat_cap_b', 'cloth_accent', {
        color: spraySecondary, roughness: 0.38, metalness: 0.06
    });
    const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalMuralMat = makeCanvasDecal('decal_graffiti_mural', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);

        const g1 = ctx.createRadialGradient(w * 0.48, h * 0.52, w * 0.04, w * 0.48, h * 0.52, w * 0.44);
        g1.addColorStop(0, `${spraySecondary}88`);
        g1.addColorStop(0.55, `${sprayPrimary}44`);
        g1.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.translate(w * 0.5, h * 0.54);
        ctx.rotate(-0.08);

        ctx.strokeStyle = '#181C22';
        ctx.lineWidth = 22;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-w * 0.38, -h * 0.14);
        ctx.lineTo(-w * 0.18, -h * 0.26);
        ctx.lineTo(w * 0.28, -h * 0.18);
        ctx.lineTo(w * 0.40, 0);
        ctx.lineTo(w * 0.24, h * 0.22);
        ctx.lineTo(-w * 0.30, h * 0.18);
        ctx.closePath();
        ctx.stroke();

        const grad = ctx.createLinearGradient(0, -h * 0.22, 0, h * 0.22);
        grad.addColorStop(0, '#FFF6E5');
        grad.addColorStop(0.45, sprayPrimary);
        grad.addColorStop(1, spraySecondary);

        ctx.font = '900 132px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.fillStyle = '#14171D';
        ctx.fillText('KREW', 12, 14, w * 0.80);

        ctx.lineWidth = 18;
        ctx.strokeStyle = '#14171D';
        ctx.strokeText('KREW', 0, 0, w * 0.80);

        ctx.fillStyle = grad;
        ctx.fillText('KREW', 0, 0, w * 0.80);

        ctx.lineWidth = 5;
        ctx.strokeStyle = '#FFF6E5';
        ctx.strokeText('KREW', -3, -4, w * 0.80);

        ctx.fillStyle = '#FF9E2C';
        ctx.strokeStyle = '#14171D';
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(-66, -110);
        ctx.lineTo(-48, -168);
        ctx.lineTo(-14, -132);
        ctx.lineTo(12, -182);
        ctx.lineTo(36, -130);
        ctx.lineTo(74, -162);
        ctx.lineTo(62, -106);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const drips = [-150, -82, -18, 44, 118, 165];
        for (let i = 0; i < drips.length; i++) {
            const dx = drips[i];
            const dl = 36 + (i % 3) * 28;
            ctx.fillStyle = i % 2 === 0 ? sprayPrimary : spraySecondary;
            ctx.beginPath();
            ctx.roundRect(dx - 5, 58, 10, dl, 5);
            ctx.fill();
        }

        ctx.fillStyle = '#FFF6E5';
        ctx.font = '900 44px sans-serif';
        ctx.strokeStyle = '#14171D';
        ctx.lineWidth = 8;
        ctx.strokeText('BLOCK 99', 68, 108, w * 0.48);
        ctx.fillText('BLOCK 99', 68, 108, w * 0.48);

        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02, transparent: true });

    const decalStencilMat = makeCanvasDecal('decal_graffiti_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = `${spraySecondary}55`;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.36, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#181C22';
        ctx.lineWidth = 10;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.50);
        ctx.lineTo(w * 0.62, h * 0.50);
        ctx.lineTo(w * 0.62, h * 0.32);
        ctx.lineTo(w * 0.88, h * 0.54);
        ctx.lineTo(w * 0.62, h * 0.76);
        ctx.lineTo(w * 0.62, h * 0.58);
        ctx.lineTo(w * 0.18, h * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.font = '900 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 6;
        ctx.strokeText('ZONE 04', w * 0.5, h * 0.86, w * 0.82);
        ctx.fillStyle = sprayPrimary;
        ctx.fillText('ZONE 04', w * 0.5, h * 0.86, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.74, metalness: 0.02, transparent: true });

    const decalBackTagMat = makeCanvasDecal('decal_graffiti_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(0.10);
        ctx.font = 'italic 900 76px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeStyle = '#14171D';
        ctx.lineWidth = 12;
        ctx.strokeText('VIBE!', 0, -10, w * 0.82);
        ctx.fillStyle = spraySecondary;
        ctx.fillText('VIBE!', 0, -10, w * 0.82);

        ctx.strokeStyle = sprayPrimary;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(-w * 0.34, 42);
        ctx.quadraticCurveTo(0, 26, w * 0.36, 48);
        ctx.stroke();
        ctx.restore();
    }, { width: 256, height: 256, roughness: 0.74, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_brick;
        const sA = rHex(applied.accentColor, p.sprayA);
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_wall_brick) matByName.mat_wall_brick.color.set(p.brick);
        if (matByName.mat_wall_brick_alt) matByName.mat_wall_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_wall_concrete) matByName.mat_wall_concrete.color.set(p.concrete);
        if (matByName.mat_wall_dark_trim) matByName.mat_wall_dark_trim.color.set(p.trimDark);
        if (matByName.mat_wall_metal) matByName.mat_wall_metal.color.set(p.metal);
        if (matByName.mat_alley_crate) matByName.mat_alley_crate.color.set(p.crate);
        if (matByName.mat_cap_a) matByName.mat_cap_a.color.set(sA);
        if (matByName.mat_cap_b) matByName.mat_cap_b.color.set(p.sprayB);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(lHex);
            setDayEmissive(matByName.mat_lamp_glow, lHex, 0.25);
            setNightEmissive(matByName.mat_lamp_glow, lHex, 1.55);
        }
    });

    const dadoMesh = markNamedPart(makeMesh(
        'wall_base_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const shaftMesh = markNamedPart(makeMesh(
        'wall_main_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matBrick
    ));
    shaftMesh.position.set(0, L.shaftCenterY, 0);
    animGroup.add(shaftMesh);

    const copingBase = markNamedPart(makeMesh(
        'wall_top_coping',
        makeRoundedBox(L.wallW, L.copingBaseH, L.wallD + 0.07, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    copingBase.position.set(0, L.wallH - L.copingTotalH + L.copingBaseH * 0.5, 0);
    animGroup.add(copingBase);

    const copingCap = markNamedPart(makeMesh(
        'wall_coping_cap_inset',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.04, L.copingCapH, L.wallD + 0.02, 0.012, 1, L.smooth)),
        matConcrete
    ));
    copingCap.position.set(0, L.wallH - L.copingCapH * 0.5, 0);
    animGroup.add(copingCap);

    const utilityAlcove = markNamedPart(makeMesh(
        'wall_utility_alcove',
        makeRecessedPanel(0.34, 0.44, 0.10, 0.032, 0.065, 0.008, { upAxis: '+z' }),
        matDarkTrim
    ));
    utilityAlcove.position.set(-0.72, Math.min(L.wallH - 0.56, 1.62), L.wallD * 0.5 + 0.035);
    animGroup.add(utilityAlcove);

    const utilityMeter = makeMesh(
        'wall_utility_meter',
        makeRoundedBox(0.18, 0.24, 0.04, 0.008, 1, 2.4),
        matMetal
    );
    utilityMeter.position.set(-0.72, utilityAlcove.position.y, L.wallD * 0.5 + 0.038);
    animGroup.add(utilityMeter);

    const drainFrame = markNamedPart(makeMesh(
        'wall_drain_grate_frame',
        makeRecessedPanel(0.30, 0.16, 0.04, 0.022, 0.024, 0.005, { upAxis: '+z' }),
        matDarkTrim
    ));
    drainFrame.position.set(0.56, L.dadoH * 0.5, L.wallD * 0.5 + 0.028);
    animGroup.add(drainFrame);

    const grateBarGeo = makeRoundedBox(0.24, 0.016, 0.018, 0.004, 1, 2.4);
    for (let bi = 0; bi < 3; bi++) {
        const bar = makeMesh(`wall_drain_bar_${bi + 1}`, grateBarGeo, matMetal);
        bar.position.set(0.56, L.dadoH * 0.5 + (bi - 1) * 0.036, L.wallD * 0.5 + 0.038);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.shaftH - 0.04, 0.11, 0.012, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`wall_back_buttress_${tag}`, buttressGeo, matConcrete));
        buttress.position.set(sgn * 0.78, L.shaftCenterY, -L.wallD * 0.5 - 0.04);
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const rBackPipe = 0.022;
    const backPipeV = markNamedPart(makeMesh(
        'wall_back_conduit_vert',
        makeTaperedTube([[0.52, L.dadoH - 0.02, -L.wallD * 0.5 - 0.038], [0.52, L.wallH - 0.24, -L.wallD * 0.5 - 0.038]], rBackPipe, 6, 8),
        matMetal
    ));
    const backPipeH = makeMesh(
        'wall_back_conduit_horiz',
        makeTaperedTube([[0.52, L.wallH - 0.24, -L.wallD * 0.5 - 0.038], [-0.46, L.wallH - 0.24, -L.wallD * 0.5 - 0.038]], rBackPipe, 6, 8),
        matMetal
    );
    const backBox = markNamedPart(makeMesh(
        'wall_back_junction_box',
        makeRecessedPanel(0.26, 0.30, 0.08, 0.024, 0.042, 0.008, { upAxis: '-z' }),
        matDarkTrim
    ));
    backBox.position.set(0.42, 1.38, -L.wallD * 0.5 - 0.026);
    animGroup.add(backPipeV, backPipeH, backBox);

    const reliefGeo = makeRoundedBox(0.22, 0.085, 0.024, 0.006, 1, 2.5);
    const frontBricks = [
        [-0.78, L.wallH - 0.34, L.wallD * 0.5 + 0.006],
        [-0.32, L.wallH - 0.30, L.wallD * 0.5 + 0.006],
        [0.18, L.wallH - 0.36, L.wallD * 0.5 + 0.006],
        [0.74, L.wallH - 0.31, L.wallD * 0.5 + 0.006],
        [0.86, 1.56, L.wallD * 0.5 + 0.006],
        [0.84, 0.72, L.wallD * 0.5 + 0.006]
    ];
    for (let i = 0; i < frontBricks.length; i++) {
        const b = makeMesh(`wall_brick_relief_f_${i + 1}`, reliefGeo, i % 2 === 0 ? matBrickAlt : matBrick);
        b.position.set(frontBricks[i][0], frontBricks[i][1], frontBricks[i][2]);
        b.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(b);
    }

    const backBricks = [
        [-0.44, L.wallH - 0.44, -L.wallD * 0.5 - 0.006],
        [0.08, L.wallH - 0.48, -L.wallD * 0.5 - 0.006],
        [-0.48, 0.78, -L.wallD * 0.5 - 0.006],
        [0.14, 0.64, -L.wallD * 0.5 - 0.006]
    ];
    for (let i = 0; i < backBricks.length; i++) {
        const b = makeMesh(`wall_brick_relief_b_${i + 1}`, reliefGeo, matBrickAlt);
        b.position.set(backBricks[i][0], backBricks[i][1], backBricks[i][2]);
        b.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(b);
    }
    reliefGeo.dispose();

    mountSurfaceDecal('graffiti_mural_main', shaftMesh, decalMuralMat, [1.22, 1.04], {
        face: '+z',
        offsetUV: [0.18, -0.02],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    mountSurfaceDecal('graffiti_stencil_dado', shaftMesh, decalStencilMat, [0.36, 0.36], {
        face: '+z',
        offsetUV: [-0.72, -L.shaftH * 0.5 + 0.34],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    mountSurfaceDecal('graffiti_tag_back', shaftMesh, decalBackTagMat, [0.76, 0.56], {
        face: '-z',
        offsetUV: [-0.14, 0.06],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    if (topTrimStyle === 'chain_fence_top') {
        const rPost = 0.024;
        const postXs = [-0.88, 0.0, 0.88];
        for (let pi = 0; pi < postXs.length; pi++) {
            const px = postXs[pi];
            const post = markNamedPart(makeMesh(
                `fence_post_${pi + 1}`,
                makeTaperedTube([[px, L.wallH - 0.02, 0], [px, L.wallH + L.fenceH, 0]], rPost, 4, 8),
                matMetal
            ));
            const outrigger = makeMesh(
                `fence_outrigger_${pi + 1}`,
                makeTaperedTube([[px, L.wallH + L.fenceH - 0.02, 0], [px, L.wallH + L.fenceH + 0.16, 0.14]], 0.016, 4, 8),
                matDarkTrim
            );
            animGroup.add(post, outrigger);
        }

        const topRail = markNamedPart(makeMesh(
            'fence_top_rail',
            makeTaperedTube([[-0.88, L.wallH + L.fenceH - 0.03, 0], [0.88, L.wallH + L.fenceH - 0.03, 0]], 0.018, 6, 8),
            matMetal
        ));
        animGroup.add(topRail);

        const rWire = 0.007;
        for (let wi = 0; wi < 3; wi++) {
            const wy = L.wallH + 0.15 + wi * 0.16;
            const wire = makeMesh(
                `fence_wire_horiz_${wi + 1}`,
                makeTaperedTube([[-0.88, wy, 0], [0.88, wy, 0]], rWire, 4, 6),
                matDarkTrim
            );
            animGroup.add(wire);
        }

        const diagPairs = [
            [[-0.86, L.wallH + 0.04, 0], [-0.44, L.wallH + L.fenceH - 0.04, 0]],
            [[-0.44, L.wallH + 0.04, 0], [0.0, L.wallH + L.fenceH - 0.04, 0]],
            [[0.0, L.wallH + 0.04, 0], [0.44, L.wallH + L.fenceH - 0.04, 0]],
            [[0.44, L.wallH + 0.04, 0], [0.86, L.wallH + L.fenceH - 0.04, 0]],
            [[-0.44, L.wallH + L.fenceH - 0.04, 0], [0.0, L.wallH + 0.04, 0]],
            [[0.44, L.wallH + L.fenceH - 0.04, 0], [0.0, L.wallH + 0.04, 0]]
        ];
        for (let di = 0; di < diagPairs.length; di++) {
            makeStrutBetween(`fence_mesh_diag_${di + 1}`, diagPairs[di][0], diagPairs[di][1], 0.006, matDarkTrim, {
                embed: 0.01, radialSeg: 6, parent: animGroup
            });
        }

        const topWire = makeMesh(
            'fence_security_wire',
            makeTaperedTube([[-0.88, L.wallH + L.fenceH + 0.14, 0.13], [0.88, L.wallH + L.fenceH + 0.14, 0.13]], 0.008, 6, 6),
            matMetal
        );
        animGroup.add(topWire);
    } else if (topTrimStyle === 'conduit_pipes') {
        const rPipe = 0.026;
        const pipeYs = [L.wallH - 0.27, L.wallH - 0.36];
        for (let pi = 0; pi < pipeYs.length; pi++) {
            const py = pipeYs[pi];
            const pipe = markNamedPart(makeMesh(
                `wall_front_conduit_${pi + 1}`,
                makeTaperedTube([[-0.96, py, L.wallD * 0.5 + 0.036], [0.96, py, L.wallD * 0.5 + 0.036]], rPipe, 8, 10),
                matMetal
            ));
            animGroup.add(pipe);
        }

        const clampGeo = makeRoundedBox(0.05, 0.18, 0.068, 0.008, 1, 2.4);
        for (const [ci, cx] of [-0.76, -0.24, 0.24, 0.76].entries()) {
            const bracket = makeMesh(`wall_conduit_clamp_${ci + 1}`, clampGeo, matDarkTrim);
            bracket.position.set(cx, L.wallH - 0.315, L.wallD * 0.5 + 0.022);
            animGroup.add(bracket);
        }
        clampGeo.dispose();

        const ventHood = markNamedPart(makeMesh(
            'wall_roof_vent_cowl',
            makeRecessedPanel(0.42, 0.22, 0.26, 0.032, 0.08, 0.010, { upAxis: '+z' }),
            matDarkTrim
        ));
        ventHood.position.set(0.48, L.wallH + 0.095, 0);
        animGroup.add(ventHood);
    }

    const alleyPropMeshes = [];
    if (hasAlleyProps) {
        const lampArm = markNamedPart(makeMesh(
            'alley_lamp_arm',
            makeTaperedTube([
                [0.44, L.wallH - 0.24, L.wallD * 0.5 - 0.015],
                [0.44, L.wallH - 0.18, L.wallD * 0.5 + 0.18],
                [0.44, L.wallH - 0.26, L.wallD * 0.5 + 0.28]
            ], 0.018, 10, 8),
            matDarkTrim
        ));
        const lampHood = markNamedPart(makeMesh(
            'alley_lamp_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.09, 0.18, 0.014, 1, 2.4)),
            matDarkTrim
        ));
        lampHood.position.set(0.44, L.wallH - 0.27, L.wallD * 0.5 + 0.30);
        lampHood.rotation.x = 0.26;

        const lampLens = markNamedPart(makeMesh(
            'alley_lamp_lens',
            makeRoundedBox(0.21, 0.03, 0.13, 0.008, 1, 2.2),
            matLampGlow,
            false
        ));
        lampLens.position.set(0.44, L.wallH - 0.315, L.wallD * 0.5 + 0.29);
        lampLens.rotation.x = 0.26;
        animGroup.add(lampArm, lampHood, lampLens);

        const crateX = -0.62;
        const crateZ = L.wallD * 0.5 + 0.25;
        const crateBody = markNamedPart(makeMesh(
            'alley_milk_crate',
            makeRecessedPanel(L.crateW, L.crateH, L.crateD, 0.036, 0.06, 0.010, { upAxis: '+y' }),
            matCrate
        ));
        crateBody.position.set(crateX, L.crateH * 0.5, crateZ);
        crateBody.rotation.y = 0.14;
        animGroup.add(crateBody);
        alleyPropMeshes.push(crateBody);

        const crateBand = makeMesh(
            'alley_crate_rim',
            makeRoundedBox(L.crateW + 0.016, 0.038, L.crateD + 0.016, 0.008, 1, 2.4),
            matCrate
        );
        crateBand.position.set(crateX, L.crateH - 0.019, crateZ);
        crateBand.rotation.y = 0.14;
        animGroup.add(crateBand);

        const rCan = 0.034;
        const canGeo = makeLatheProfile([
            [0, 0], [rCan, 0], [rCan, 0.145], [rCan * 0.72, 0.172], [rCan * 0.28, 0.178], [0, 0.178]
        ], 12);
        const capGeo = makeLatheProfile([
            [0, 0], [rCan * 0.88, 0], [rCan * 0.88, 0.036], [rCan * 0.76, 0.042], [0, 0.042]
        ], 12);

        const canSpecs = [
            { x: crateX - 0.07, y: L.crateH - 0.006, z: crateZ + 0.04, capMat: matCapA, tilt: 0 },
            { x: crateX + 0.06, y: L.crateH - 0.006, z: crateZ - 0.04, capMat: matCapB, tilt: 0 },
            { x: crateX + 0.28, y: 0.0, z: crateZ + 0.06, capMat: matCapA, tilt: 0.04 }
        ];
        for (let ci = 0; ci < canSpecs.length; ci++) {
            const cs = canSpecs[ci];
            const can = markNamedPart(makeMesh(`spray_can_${ci + 1}`, canGeo, matCanBody));
            can.position.set(cs.x, cs.y, cs.z);
            can.rotation.z = cs.tilt;
            const cap = makeMesh(`spray_can_cap_${ci + 1}`, capGeo, cs.capMat);
            cap.position.set(cs.x, cs.y + 0.172, cs.z);
            cap.rotation.z = cs.tilt;
            animGroup.add(can, cap);
            alleyPropMeshes.push(can);
        }
        canGeo.dispose();
        capGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.72, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([dadoMesh, shaftMesh, copingBase, copingCap], {
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    if (alleyPropMeshes.length > 0) {
        addAutoCollider(alleyPropMeshes, {
            name: 'col_alley_props',
            type: 'box',
            parentNode: animGroup,
            layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}