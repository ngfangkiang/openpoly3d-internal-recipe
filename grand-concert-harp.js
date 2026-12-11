// Asset: grand_concert_harp | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Grand concert pedal harp with fluted gilded column, S-curved harmonic neck,
// color-coded strings, staved resonator back, articulated pedal & tuning drawer, and companion music stand.

export const meta = {
    id: 'grand_concert_harp',
    name: 'Grand Concert Harp',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['concert_instrument', 'openable_drawer', 'pedal_mechanism', 'stage_focal_prop'],
    sceneTags: ['harp', 'music', 'instrument', 'orchestra', 'stage', 'concert', 'gilded', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gilded_mahogany', options: ['gilded_mahogany', 'ivory_gold', 'ebony_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        harpHeight: { type: 'number', group: 'proportion', default: 1.78, min: 1.48, max: 1.96, step: 0.08 },
        hasMusicStand: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Mahogany Concert', values: { colorway: 'gilded_mahogany', accentColor: '', harpHeight: 1.78, hasMusicStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Salon Harp', values: { colorway: 'ivory_gold', accentColor: '', harpHeight: 1.48, hasMusicStand: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Imperial Orchestra Grand', values: { colorway: 'gilded_mahogany', accentColor: '', harpHeight: 1.96, hasMusicStand: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Recital Stage', values: { colorway: 'ebony_brass', accentColor: '#FF9E2C', harpHeight: 1.82, hasMusicStand: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ivory Soloist Harp', values: { colorway: 'ivory_gold', accentColor: '#FFE082', harpHeight: 1.72, hasMusicStand: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['concert_grand_piano', 'velvet_harpist_bench', 'orchestra_conductor_podium', 'vintage_stage_microphone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountOnBounds, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_mahogany', 'ivory_gold', 'ebony_brass'], 'gilded_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const harpHeight = clamp(options.harpHeight, 1.48, 1.96, 1.78);
    const hasMusicStand = options.hasMusicStand !== undefined ? Boolean(options.hasMusicStand) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, harpHeight, hasMusicStand, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gilded_mahogany: {
            wood: '#6D3422', soundboard: '#E5C392', gold: '#DFB14B',
            brass: '#C9983E', velvet: '#7D1F2C', dark: '#2A1D1B',
            paper: '#FBF3E2', glow: '#FFAD42'
        },
        ivory_gold: {
            wood: '#EFE5D1', soundboard: '#F7E7C8', gold: '#E5BC5A',
            brass: '#CCA044', velvet: '#2F5597', dark: '#3A342E',
            paper: '#FFFDF7', glow: '#FFE082'
        },
        ebony_brass: {
            wood: '#24272F', soundboard: '#D8B480', gold: '#D8A848',
            brass: '#B88938', velvet: '#8B2635', dark: '#17191E',
            paper: '#F6EEDF', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gilded_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hRatio = harpHeight / 1.78;
    const L = strictLayout({
        S, hRatio,
        harpH: harpHeight * S,
        footH: 0.045 * S,
        baseH: 0.215 * S,
        baseW: 0.46 * S,
        baseD: 0.78 * S,
        pillarZ: 0.30 * S,
        pillarTopY: (harpHeight - 0.14) * S,
        rPillarBot: 0.046 * S,
        rPillarTop: 0.036 * S,
        boardBotZ: 0.23 * S,
        boardBotY: 0.20 * S,
        kneeZ: -0.35 * S,
        kneeY: 1.06 * hRatio * S,
        crownJoinY: (harpHeight - 0.19) * S,
        neckThickX: 0.052 * S,
        drawerW: 0.24 * S,
        drawerH: 0.072 * S,
        drawerD: 0.24 * S,
        drawerStroke: 0.15 * S,
        standX: 0.48 * S,
        standZ: 0.06 * S,
        standH: 1.06 * S,
        hasMusicStand
    });

    const matWood = makeMat('mat_harp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.56, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matSoundboard = makeMat('mat_harp_soundboard', 'primary_surface', {
        color: pal.soundboard, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matGold = makeMat('mat_harp_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_harp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matVelvet = makeMat('mat_harp_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matDark = makeMat('mat_harp_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.74, metalness: 0.05
    });
    const matPaper = makeMat('mat_harp_paper', 'secondary_trim', {
        color: pal.paper, roughness: 0.82, metalness: 0.01
    });
    const matStrGut = makeMat('mat_string_gut', 'secondary_trim', {
        color: '#F5EBD4', roughness: 0.34, metalness: 0.16
    });
    const matStrRed = makeMat('mat_string_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.34, metalness: 0.14
    });
    const matStrBlue = makeMat('mat_string_blue', 'cloth_accent', {
        color: '#2F6FD6', roughness: 0.34, metalness: 0.14
    });
    const matGlow = makeMat('mat_harp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecal = makeCanvasDecal('mat_harp_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8BE5E';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#C9983E';
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F7DC8C';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AURELIA CONCERT', w * 0.5, h * 0.42, w - 56);
        ctx.font = '20px Georgia, serif';
        ctx.fillStyle = '#DFB14B';
        ctx.fillText('GRAND PEDAL HARP · NO. 47', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.48, transparent: false });

    const scoreDecal = makeCanvasDecal('mat_sheet_music_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FBF3E2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D9C7A6';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#382B22';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('ARPEGGIO IN C MAJOR', w * 0.5, 58, w - 48);
        ctx.strokeStyle = '#4A3E35';
        ctx.lineWidth = 2;
        for (let staff = 0; staff < 4; staff++) {
            const sy = 104 + staff * 92;
            for (let ln = 0; ln < 5; ln++) {
                ctx.beginPath();
                ctx.moveTo(36, sy + ln * 10);
                ctx.lineTo(w - 36, sy + ln * 10);
                ctx.stroke();
            }
            for (let n = 0; n < 9; n++) {
                const nx = 64 + n * 44;
                const ny = sy + ((n * 3 + staff * 2) % 5) * 10;
                ctx.fillStyle = '#2B221C';
                ctx.beginPath();
                ctx.ellipse(nx, ny, 7, 5, -0.35, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.moveTo(nx + 6, ny);
                ctx.lineTo(nx + 6, ny - 26);
                ctx.stroke();
            }
        }
    }, { width: 512, height: 512, roughness: 0.80, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_harp_wood) matByName.mat_harp_wood.color.set(p.wood);
        if (matByName.mat_harp_soundboard) matByName.mat_harp_soundboard.color.set(p.soundboard);
        if (matByName.mat_harp_gold) matByName.mat_harp_gold.color.set(p.gold);
        if (matByName.mat_harp_brass) matByName.mat_harp_brass.color.set(p.brass);
        if (matByName.mat_harp_velvet) matByName.mat_harp_velvet.color.set(p.velvet);
        if (matByName.mat_harp_dark) matByName.mat_harp_dark.color.set(p.dark);
        if (matByName.mat_harp_glow) {
            matByName.mat_harp_glow.color.set(g);
            setDayEmissive(matByName.mat_harp_glow, g, 0.20);
            setNightEmissive(matByName.mat_harp_glow, g, 1.55);
        }
    });

    // 1. Pedestal Base (Pedal Box) & 4 Carved Claw Feet
    const baseGroup = markNamedPart(makeGroup('harp_pedestal_base'));
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.044 * S, 0.018 * S],
        [0.034 * S, 0.038 * S], [0.040 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
    ], 12);
    const footCoords = [
        [-L.baseW * 0.38, L.baseD * 0.36], [L.baseW * 0.38, L.baseD * 0.36],
        [-L.baseW * 0.38, -L.baseD * 0.34], [L.baseW * 0.38, -L.baseD * 0.34]
    ];
    for (let i = 0; i < footCoords.length; i++) {
        const [fx, fz] = footCoords[i];
        const foot = makeMesh(`harp_claw_foot_${i + 1}`, footGeo, matGold);
        foot.position.set(fx, 0, fz);
        baseGroup.add(foot);
    }
    footGeo.dispose();

    const lowerPlinthH = 0.048 * S;
    const lowerPlinth = markNamedPart(makeMesh(
        'harp_base_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, lowerPlinthH, L.baseD, 0.016 * S, 2, 2.5)),
        matWood
    ));
    lowerPlinth.position.set(0, L.footH + lowerPlinthH * 0.5, 0.01 * S);
    baseGroup.add(lowerPlinth);

    const goldMoldingH = 0.022 * S;
    const goldMolding = makeMesh(
        'harp_base_gold_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.028 * S, goldMoldingH, L.baseD - 0.028 * S, 0.008 * S, 2, 2.5)),
        matGold
    );
    goldMolding.position.set(0, L.footH + lowerPlinthH + goldMoldingH * 0.5 - 0.004 * S, 0.01 * S);
    baseGroup.add(goldMolding);

    const pedalBoxH = L.baseH - L.footH - lowerPlinthH - goldMoldingH + 0.008 * S;
    const pedalBoxY = L.footH + lowerPlinthH + goldMoldingH + pedalBoxH * 0.5 - 0.008 * S;
    const pedalBox = markNamedPart(makeMesh(
        'harp_pedal_box',
        makeRoundedBox(L.baseW - 0.056 * S, pedalBoxH, L.baseD - 0.064 * S, 0.016 * S, 2, 2.5),
        matWood
    ));
    pedalBox.position.set(0, pedalBoxY, 0.01 * S);
    baseGroup.add(pedalBox);

    const topCapH = 0.020 * S;
    const topCap = makeMesh(
        'harp_base_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.040 * S, topCapH, L.baseD - 0.044 * S, 0.008 * S, 2, 2.5)),
        matGold
    );
    topCap.position.set(0, L.baseH - topCapH * 0.5 + 0.006 * S, 0.01 * S);
    baseGroup.add(topCap);

    // Subtle warm stage accent light strip recessed under front pedestal overhang
    const stageLight = makeMesh(
        'harp_base_accent_light',
        makeRoundedBox(L.baseW * 0.52, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6),
        matGlow, false
    );
    stageLight.position.set(0, L.footH + 0.010 * S, L.baseD * 0.5 + 0.006 * S);
    baseGroup.add(stageLight);

    // Maker's brass nameplate mounted on front pedestal face
    const plaqueFrame = makeMesh(
        'harp_maker_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.058 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
        matGold
    );
    mountOnBounds(plaqueFrame, pedalBox, '+z', 0.002 * S, [0, 0.008 * S, 0], baseGroup);
    mountSurfaceDecal('harp_maker_plaque_face', plaqueFrame, plaqueDecal, [0.16 * S, 0.046 * S], { face: '+z', surfaceOffset: 0.0035 * S });

    // Concealed velvet-lined tuning-key drawer sliding out the rear-left/front-side of pedestal
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tuning_pivot', animGroup, [0, pedalBoxY, -L.baseD * 0.5 + 0.042 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tuning_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'harp_tuning_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerLiner = makeMesh(
        'harp_drawer_velvet_liner',
        makeRoundedBox(L.drawerW - 0.036 * S, 0.008 * S, L.drawerD - 0.036 * S, 0.002 * S, 1, 2.6),
        matVelvet
    );
    drawerLiner.position.set(0, -L.drawerH * 0.30, L.drawerD * 0.5);
    const drawerFace = makeMesh(
        'harp_drawer_front_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.018 * S, 0.005 * S, 2, 2.5)),
        matWood
    );
    drawerFace.position.set(0, 0, -0.008 * S);
    const drawerKnob = makeMesh('harp_drawer_knob', new THREE.SphereGeometry(0.012 * S, 10, 8), matGold);
    drawerKnob.position.set(0, 0, -0.024 * S);
    const keyShaft = makeMesh('harp_tuning_key_shaft', makeRoundedBox(0.012 * S, 0.012 * S, 0.095 * S, 0.004 * S, 1, 2.6), matBrass);
    keyShaft.position.set(-0.02 * S, -L.drawerH * 0.14, L.drawerD * 0.5);
    const keyHandle = makeMesh('harp_tuning_key_handle', makeRoundedBox(0.072 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.6), matGold);
    keyHandle.position.set(-0.02 * S, -L.drawerH * 0.14, L.drawerD * 0.5 + 0.044 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFace, drawerKnob, keyShaft, keyHandle);

    // 7 Concert Foot Pedals (3 on +X left, 4 on -X right; front-right pedal articulated via lever_pivot)
    const pedalSpecs = [
        { side: 1, zOff: -0.18 * S, yaw: 0.35, active: false },
        { side: 1, zOff: -0.04 * S, yaw: 0.10, active: false },
        { side: 1, zOff: 0.10 * S, yaw: -0.18, active: false },
        { side: -1, zOff: -0.22 * S, yaw: -0.38, active: false },
        { side: -1, zOff: -0.10 * S, yaw: -0.16, active: false },
        { side: -1, zOff: 0.02 * S, yaw: 0.06, active: false },
        { side: -1, zOff: 0.14 * S, yaw: 0.28, active: true }
    ];
    for (let i = 0; i < pedalSpecs.length; i++) {
        const ps = pedalSpecs[i];
        const px = ps.side * (L.baseW * 0.5 - 0.028 * S);
        const py = L.footH + lowerPlinthH + 0.026 * S;
        const slotBezel = makeMesh(
            `harp_pedal_bezel_${i + 1}`,
            makeRoundedBox(0.024 * S, 0.048 * S, 0.052 * S, 0.005 * S, 1, 2.6),
            matDark
        );
        slotBezel.position.set(px, py, ps.zOff);
        baseGroup.add(slotBezel);

        if (ps.active) {
            const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [px, py, ps.zOff], {
                role: 'pedal_lever', kind: 'rigid_pivot', axes: ['z'],
                limitsDeg: { z: [-18, 12] }, defaultOpenRatio: openAmount
            }));
            const leverOff = makeOffsetGroup(leverPivot, 'lever_pedal_offset', { rot: [0, ps.yaw, openAmount * 0.24] });
            const arm = makeMesh('harp_pedal_active_arm', makeRoundedBox(0.10 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.6), matBrass);
            arm.position.set(ps.side * 0.048 * S, 0, 0);
            const pad = makeMesh('harp_pedal_active_pad', makeRoundedBox(0.042 * S, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.6), matVelvet);
            pad.position.set(ps.side * 0.088 * S, 0.004 * S, 0);
            leverOff.add(arm, pad);
        } else {
            const pGrp = makeGroup(`harp_pedal_${i + 1}`);
            pGrp.position.set(px, py, ps.zOff);
            pGrp.rotation.y = ps.yaw;
            const arm = makeMesh(`harp_pedal_arm_${i + 1}`, makeRoundedBox(0.095 * S, 0.015 * S, 0.022 * S, 0.005 * S, 1, 2.6), matBrass);
            arm.position.set(ps.side * 0.045 * S, 0, 0);
            const pad = makeMesh(`harp_pedal_pad_${i + 1}`, makeRoundedBox(0.038 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.6), matVelvet);
            pad.position.set(ps.side * 0.082 * S, 0.003 * S, 0);
            pGrp.add(arm, pad);
            baseGroup.add(pGrp);
        }
    }

    // 2. Fluted Gilded Front Pillar (Column) & Imperial Scroll Crown
    const pillarGroup = markNamedPart(makeGroup('harp_front_pillar'));
    animGroup.add(pillarGroup);

    const pBaseY = L.baseH - 0.012 * S;
    const pSpanH = L.pillarTopY - pBaseY;
    const pillarProfile = [
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.032 * S],
        [0.056 * S, 0.065 * S], [0.062 * S, 0.092 * S],
        [L.rPillarBot, 0.125 * S],
        [L.rPillarBot * 0.94, pSpanH * 0.42],
        [L.rPillarTop * 1.04, pSpanH * 0.84],
        [L.rPillarTop * 1.38, pSpanH * 0.90],
        [L.rPillarTop * 1.62, pSpanH * 0.96],
        [L.rPillarTop * 1.78, pSpanH],
        [0, pSpanH]
    ];
    const pillarGeo = makeLatheProfile(pillarProfile, 16);
    const pillarMesh = markNamedPart(makeMesh('harp_column_shaft', pillarGeo, matGold));
    pillarMesh.position.set(0, pBaseY, L.pillarZ);
    pillarGroup.add(pillarMesh);
    pillarGeo.dispose();

    // 6 Vertical Fluting Ribs around column shaft
    const fluteCount = 6;
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2 + Math.PI / 6;
        const rBot = L.rPillarBot * 0.96;
        const rTop = L.rPillarTop * 0.98;
        makeStrutBetween(
            `harp_column_flute_${i + 1}`,
            [Math.cos(ang) * rBot, pBaseY + 0.13 * S, L.pillarZ + Math.sin(ang) * rBot],
            [Math.cos(ang) * rTop, pBaseY + pSpanH * 0.84, L.pillarZ + Math.sin(ang) * rTop],
            0.0085 * S, matBrass, { parent: pillarGroup, radialSeg: 6, embed: 0.010 * S }
        );
    }

    // Mid-column ornamental ring collar
    const midCollarGeo = makeLatheProfile([
        [0, 0], [L.rPillarBot * 1.18, 0], [L.rPillarBot * 1.28, 0.018 * S],
        [L.rPillarBot * 1.18, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const midCollar = makeMesh('harp_column_mid_ring', midCollarGeo, matBrass);
    midCollar.position.set(0, pBaseY + pSpanH * 0.44, L.pillarZ);
    pillarGroup.add(midCollar);
    midCollarGeo.dispose();

    // Sculpted Imperial Scroll Crown Capital
    const crownGeo = makeLatheProfile([
        [0, 0], [L.rPillarTop * 1.75, 0], [L.rPillarTop * 2.05, 0.042 * S],
        [L.rPillarTop * 1.65, 0.088 * S], [L.rPillarTop * 1.15, 0.122 * S],
        [0.020 * S, 0.145 * S], [0, 0.155 * S]
    ], 14);
    const crownCap = markNamedPart(makeMesh('harp_crown_capital', crownGeo, matGold));
    crownCap.position.set(0, L.pillarTopY - 0.010 * S, L.pillarZ);
    pillarGroup.add(crownCap);
    crownGeo.dispose();

    // Carved Crown Scroll Finial Crest (extruded in YZ plane via axis: 'x')
    const crestPts = [
        [-0.06 * S, 0.0], [0.06 * S, 0.0], [0.095 * S, 0.045 * S],
        [0.075 * S, 0.105 * S], [0.02 * S, 0.138 * S],
        [-0.055 * S, 0.115 * S], [-0.085 * S, 0.055 * S]
    ];
    const crestGeo = makeBeveledExtrude(crestPts, 0.036 * S, 0.009 * S, { axis: 'x', bevelSegments: 2, smoothBevel: true });
    const crestMesh = makeMesh('harp_crown_scroll_crest', crestGeo, matGold);
    crestMesh.position.set(0, L.pillarTopY + 0.025 * S, L.pillarZ + 0.015 * S);
    pillarGroup.add(crestMesh);

    // 3. Staved Tapered Resonator Soundboard (Front Spruce Face + 5-Ribbed Back + 4 Soundholes)
    const boardGroup = markNamedPart(makeGroup('harp_soundboard_body'));
    animGroup.add(boardGroup);

    const soundboardProfile = [
        [-1.0, -0.26], [1.0, -0.26], [1.04, -0.05],
        [0.84, 0.42], [0.46, 0.86], [0.0, 1.0],
        [-0.46, 0.86], [-0.84, 0.42], [-1.04, -0.05]
    ];
    const boardGeo = makeLoftSurface(
        [
            [0, L.boardBotY - 0.02 * S, L.boardBotZ + 0.02 * S],
            [0, L.boardBotY + (L.kneeY - L.boardBotY) * 0.45, L.boardBotZ + (L.kneeZ - L.boardBotZ) * 0.45],
            [0, L.kneeY + 0.02 * S, L.kneeZ - 0.02 * S]
        ],
        [
            { t: 0.0, profile: soundboardProfile, scaleX: 0.195 * S, scaleY: 0.145 * S },
            { t: 0.48, profile: soundboardProfile, scaleX: 0.138 * S, scaleY: 0.110 * S },
            { t: 1.0, profile: soundboardProfile, scaleX: 0.068 * S, scaleY: 0.068 * S }
        ],
        { tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const boardShell = markNamedPart(makeMesh('harp_resonator_box', boardGeo, matWood));
    boardGroup.add(boardShell);

    // Flat Spruce Soundboard Top Plate & Raised String Center Rib
    const bdx = 0;
    const bdy = L.kneeY - L.boardBotY;
    const bdz = L.kneeZ - L.boardBotZ;
    const boardLen = Math.hypot(bdy, bdz);
    const boardDirY = bdy / boardLen;
    const boardDirZ = bdz / boardLen;
    // Outward normal of flat top soundboard (+Y/+Z) = (-boardDirZ, boardDirY) in (Y, Z)
    const topNormY = -boardDirZ;
    const topNormZ = boardDirY;
    const boardTiltX = Math.atan2(-boardDirZ, boardDirY);

    const sprucePlate = makeLoftSurface(
        [
            [0, L.boardBotY + topNormY * 0.036 * S, L.boardBotZ + topNormZ * 0.036 * S],
            [0, L.kneeY + topNormY * 0.018 * S, L.kneeZ + topNormZ * 0.018 * S]
        ],
        [
            { t: 0.0, profile: 'rect', scaleX: 0.36 * S, scaleY: 0.018 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.125 * S, scaleY: 0.014 * S }
        ],
        { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    const spruceMesh = markNamedPart(makeMesh('harp_spruce_soundboard', sprucePlate, matSoundboard));
    boardGroup.add(spruceMesh);

    makeStrutBetween(
        'harp_string_center_rib',
        [0, L.boardBotY + topNormY * 0.048 * S, L.boardBotZ + topNormZ * 0.048 * S],
        [0, L.kneeY + topNormY * 0.028 * S, L.kneeZ + topNormZ * 0.028 * S],
        [0.015 * S, 0.009 * S], matWood, { parent: boardGroup, radialSeg: 8, embed: 0.010 * S }
    );

    // Rear 4 Arched Soundholes with Brass Trim Rings (Back 3/4 craftsmanship!)
    for (let i = 0; i < 4; i++) {
        const u = 0.22 + i * 0.185;
        const hy = L.boardBotY + bdy * u;
        const hz = L.boardBotZ + bdz * u;
        const bellyDepth = (0.145 * (1 - u) + 0.068 * u) * S;
        const holeR = (0.048 - i * 0.007) * S;
        const holeGroup = makeGroup(`harp_rear_soundhole_${i + 1}`);
        holeGroup.position.set(0, hy - topNormY * (bellyDepth - 0.008 * S), hz - topNormZ * (bellyDepth - 0.008 * S));
        holeGroup.rotation.x = boardTiltX;

        const darkCavity = makeMesh(
            `harp_soundhole_cavity_${i + 1}`,
            new THREE.CylinderGeometry(holeR, holeR, 0.024 * S, 12),
            matDark
        );
        darkCavity.rotation.x = Math.PI * 0.5;
        const brassRim = makeMesh(
            `harp_soundhole_rim_${i + 1}`,
            new THREE.TorusGeometry(holeR + 0.005 * S, 0.006 * S, 8, 16),
            matGold
        );
        brassRim.position.z = -0.010 * S;
        holeGroup.add(darkCavity, brassRim);
        boardGroup.add(holeGroup);
    }

    // Sculpted Shoulder Knee Cap joining Soundboard to Harmonic Neck
    const kneeCap = makeMesh(
        'harp_knee_shoulder_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.125 * S, 0.135 * S, 0.026 * S, 2, 2.4)),
        matWood
    );
    kneeCap.position.set(0, L.kneeY + 0.015 * S, L.kneeZ - 0.01 * S);
    boardGroup.add(kneeCap);

    const kneeTrim = makeMesh(
        'harp_knee_gold_collar',
        makeRoundedBox(0.156 * S, 0.032 * S, 0.146 * S, 0.010 * S, 2, 2.5),
        matGold
    );
    kneeTrim.position.set(0, L.kneeY - 0.035 * S, L.kneeZ + 0.01 * S);
    kneeTrim.rotation.x = boardTiltX;
    boardGroup.add(kneeTrim);

    // 4. Harmonic S-Curve Neck, Brass Action Plate & Tuning Pins
    const evalNeckMidY = (z) => {
        const t = Math.max(0, Math.min(1, (z - L.kneeZ) / (L.pillarZ - L.kneeZ)));
        const curve = t * t * (1.55 - 0.55 * t);
        return L.kneeY + (L.crownJoinY - L.kneeY) * curve - Math.sin(t * Math.PI) * 0.135 * S;
    };

    const neckSamples = 18;
    const neckPts = [];
    for (let i = 0; i <= neckSamples; i++) {
        const t = i / neckSamples;
        const z = L.kneeZ + (L.pillarZ - L.kneeZ) * t;
        const halfH = (0.044 + 0.018 * Math.sin(t * Math.PI)) * S;
        neckPts.push([z, evalNeckMidY(z) + halfH]);
    }
    for (let i = neckSamples; i >= 0; i--) {
        const t = i / neckSamples;
        const z = L.kneeZ + (L.pillarZ - L.kneeZ) * t;
        const halfH = (0.044 + 0.018 * Math.sin(t * Math.PI)) * S;
        neckPts.push([z, evalNeckMidY(z) - halfH]);
    }

    const neckGeo = makeBeveledExtrude(neckPts, L.neckThickX, 0.011 * S, { axis: 'x', bevelSegments: 2, smoothBevel: true });
    const neckMesh = markNamedPart(makeMesh('harp_harmonic_neck', neckGeo, matWood));
    animGroup.add(neckMesh);

    // Gilded Brass Action Plate mounted flush along right/audience side of S-neck
    const platePts = [];
    for (let i = 1; i < neckSamples; i++) {
        const t = i / neckSamples;
        const z = L.kneeZ + (L.pillarZ - L.kneeZ) * t;
        platePts.push([z, evalNeckMidY(z) + 0.022 * S]);
    }
    for (let i = neckSamples - 1; i >= 1; i--) {
        const t = i / neckSamples;
        const z = L.kneeZ + (L.pillarZ - L.kneeZ) * t;
        platePts.push([z, evalNeckMidY(z) - 0.030 * S]);
    }
    const actionPlateGeo = makeBeveledExtrude(platePts, 0.014 * S, 0.004 * S, { axis: 'x', bevelSegments: 1, smoothBevel: true });
    const actionPlate = markNamedPart(makeMesh('harp_brass_action_plate', actionPlateGeo, matBrass));
    actionPlate.position.x = L.neckThickX * 0.5 + 0.005 * S;
    animGroup.add(actionPlate);

    // 5. 20 Color-Coded Concert Strings (Red = C, Blue = F, Ivory = Gut) + Tuning Pins
    const stringGroup = markNamedPart(makeGroup('harp_strings_array'));
    animGroup.add(stringGroup);

    const stringCount = 20;
    const pinGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0048 * S, 0.056 * S, 6);
    const eyeletGeo = new THREE.CylinderGeometry(0.0052 * S, 0.0052 * S, 0.012 * S, 6);

    for (let i = 0; i < stringCount; i++) {
        const u = i / (stringCount - 1);
        const sz = (L.kneeZ + 0.065 * S) + ((L.boardBotZ - 0.045 * S) - (L.kneeZ + 0.065 * S)) * u;
        const topY = evalNeckMidY(sz) - 0.028 * S;
        const fracBoard = (sz - L.kneeZ) / (L.boardBotZ - L.kneeZ);
        const botY = L.kneeY + (L.boardBotY - L.kneeY) * fracBoard + topNormY * 0.038 * S;

        const mod7 = i % 7;
        const strMat = mod7 === 0 ? matStrRed : (mod7 === 3 ? matStrBlue : matStrGut);
        const rString = (0.0020 + u * 0.0012) * S;

        makeStrutBetween(
            `harp_string_${i + 1}`,
            [0, topY, sz],
            [0, botY, sz],
            rString, strMat, { parent: stringGroup, radialSeg: 5, embed: 0.014 * S, shadow: false }
        );

        const pin = makeMesh(`harp_tuning_pin_${i + 1}`, pinGeo, matGold, false);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(0.014 * S, topY + 0.024 * S, sz);
        stringGroup.add(pin);

        const eyelet = makeMesh(`harp_string_eyelet_${i + 1}`, eyeletGeo, matBrass, false);
        eyelet.position.set(0, botY + 0.002 * S, sz);
        eyelet.rotation.x = boardTiltX;
        stringGroup.add(eyelet);
    }
    pinGeo.dispose();
    eyeletGeo.dispose();

    // 6. Optional Companion Orchestral Music Stand with Sheet Music & Clip-On Lamp
    let standGroup = null;
    if (L.hasMusicStand) {
        standGroup = markNamedPart(makeGroup('harp_music_stand'));
        standGroup.position.set(L.standX, 0, L.standZ);
        standGroup.rotation.y = -0.52;
        animGroup.add(standGroup);

        const hubGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.032 * S, 0.055 * S],
            [0.022 * S, 0.095 * S], [0.018 * S, 0.14 * S], [0, 0.14 * S]
        ], 12);
        const standHub = makeMesh('stand_base_hub', hubGeo, matDark);
        standHub.position.set(0, 0.055 * S, 0);
        standGroup.add(standHub);
        hubGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
            const lx = Math.cos(ang) * 0.18 * S;
            const lz = Math.sin(ang) * 0.18 * S;
            makeStrutBetween(
                `stand_tripod_leg_${i + 1}`,
                [0, 0.11 * S, 0], [lx, 0.016 * S, lz],
                [0.014 * S, 0.011 * S], matBrass, { parent: standGroup, embed: 0.010 * S }
            );
            const pad = makeMesh(`stand_foot_pad_${i + 1}`, new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.016 * S, 8), matDark);
            pad.position.set(lx, 0.008 * S, lz);
            standGroup.add(pad);
        }

        const standPoleGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.016 * S, 0.56 * S],
            [0.024 * S, 0.57 * S], [0.024 * S, 0.61 * S],
            [0.012 * S, 0.62 * S], [0.012 * S, L.standH - 0.12 * S], [0, L.standH - 0.12 * S]
        ], 10);
        const standPole = makeMesh('stand_column_pole', standPoleGeo, matBrass);
        standPole.position.set(0, 0.12 * S, 0);
        standGroup.add(standPole);
        standPoleGeo.dispose();

        const deskPivot = markNamedPart(mountPivotAtLocal('music_desk_pivot', standGroup, [0, L.standH, 0], {
            role: 'desk_tilt', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const deskOff = makeOffsetGroup(deskPivot, 'music_desk_offset', { rot: [-0.46, 0, 0] });

        const deskW = 0.44 * S, deskH = 0.30 * S, deskThick = 0.016 * S;
        const deskBoard = markNamedPart(makeMesh(
            'stand_music_desk',
            bakeConvexEdgeHighlight(makeRoundedBox(deskW, deskH, deskThick, 0.006 * S, 2, 2.5)),
            matWood
        ));
        const deskLedge = makeMesh(
            'stand_page_ledge',
            bakeConvexEdgeHighlight(makeRoundedBox(deskW + 0.010 * S, 0.016 * S, 0.048 * S, 0.004 * S, 1, 2.6)),
            matGold
        );
        deskLedge.position.set(0, -deskH * 0.5 + 0.008 * S, 0.022 * S);

        const pageL = makeMesh('stand_sheet_page_l', makeRoundedBox(0.185 * S, 0.255 * S, 0.006 * S, 0.002 * S, 1, 2.6), matPaper);
        pageL.position.set(-0.098 * S, 0.005 * S, deskThick * 0.5 + 0.004 * S);
        const pageR = makeMesh('stand_sheet_page_r', makeRoundedBox(0.185 * S, 0.255 * S, 0.006 * S, 0.002 * S, 1, 2.6), matPaper);
        pageR.position.set(0.098 * S, 0.005 * S, deskThick * 0.5 + 0.004 * S);
        deskOff.add(deskBoard, deskLedge, pageL, pageR);

        mountSurfaceDecal('stand_score_face_l', pageL, scoreDecal, [0.165 * S, 0.235 * S], { face: '+z', surfaceOffset: 0.003 * S });
        mountSurfaceDecal('stand_score_face_r', pageR, scoreDecal, [0.165 * S, 0.235 * S], { face: '+z', surfaceOffset: 0.003 * S });

        // Clip-on Brass Orchestral Stand Lamp (Night Mode hero accent)
        const lampClip = makeMesh('stand_lamp_clip', makeRoundedBox(0.056 * S, 0.032 * S, 0.032 * S, 0.005 * S, 1, 2.6), matBrass);
        lampClip.position.set(0, deskH * 0.5 - 0.006 * S, 0);
        const lampHood = makeMesh(
            'stand_lamp_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.024 * S, 0.036 * S, 0.008 * S, 2, 2.5)),
            matGold
        );
        lampHood.position.set(0, deskH * 0.5 + 0.052 * S, 0.048 * S);
        lampHood.rotation.x = 0.35;
        const lampBulb = makeMesh(
            'stand_lamp_bulb',
            makeRoundedBox(0.165 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.6),
            matGlow, false
        );
        lampBulb.position.set(0, deskH * 0.5 + 0.042 * S, 0.046 * S);
        lampBulb.rotation.x = 0.35;
        deskOff.add(lampClip, lampHood, lampBulb);

        makeStrutBetween(
            'stand_lamp_neck',
            [0, deskH * 0.5 + 0.004 * S, 0.006 * S],
            [0, deskH * 0.5 + 0.052 * S, 0.038 * S],
            0.006 * S, matBrass, { parent: deskOff, embed: 0.008 * S }
        );
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, 0.45 * S, -0.62 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, 0.004 * S, L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket(
        'tabletop_center',
        animGroup,
        L.hasMusicStand ? [L.standX, L.standH - 0.08 * S, L.standZ] : [0, L.baseH + 0.01 * S, 0.06 * S],
        [0, 0, 0],
        { accepts: ['prop_small', 'pickup'] }
    );

    addAutoCollider(baseGroup, { name: 'col_harp_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([pillarGroup, boardGroup, neckMesh], { name: 'col_harp_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_music_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}