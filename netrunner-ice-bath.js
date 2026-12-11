// Asset: netrunner_ice_bath | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Cyberpunk cryo-immersion tub with recessed ice basin, hinged thermal lid, prismatic med-drawer & neural-link rig
export const meta = {
    id: 'netrunner_ice_bath',
    name: 'Netrunner Ice Bath',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cryo_immersion_tub', 'reclining_seat', 'openable_cryo_lid', 'prismatic_chiller_tray', 'neural_interface'],
    sceneTags: ['cyberpunk', 'netrunner', 'ice_bath', 'cryo_tub', 'clinic', 'furniture', 'sci_fi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'night_city_slate', options: ['night_city_slate', 'arasaka_crimson', 'trauma_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubLength: { type: 'number', group: 'proportion', default: 1.72, min: 1.50, max: 1.92, step: 0.08 },
        hasNeuralRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Night City Cryo Rig', values: { colorway: 'night_city_slate', accentColor: '', tubLength: 1.72, hasNeuralRig: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trauma Tub', values: { colorway: 'trauma_mint', accentColor: '', tubLength: 1.50, hasNeuralRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Arasaka Executive Pod', values: { colorway: 'arasaka_crimson', accentColor: '', tubLength: 1.92, hasNeuralRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Deep Dive Night Mode', values: { colorway: 'night_city_slate', accentColor: '#00E5FF', tubLength: 1.78, hasNeuralRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Chiller Basin', values: { colorway: 'trauma_mint', accentColor: '#FF3B6B', tubLength: 1.66, hasNeuralRig: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_ripperdoc_chair', 'cryo_coolant_rack', 'netrunner_terminal_desk', 'med_stasis_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['night_city_slate', 'arasaka_crimson', 'trauma_mint'], 'night_city_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubLength = clamp(options.tubLength, 1.50, 1.92, 1.72);
    const hasNeuralRig = options.hasNeuralRig !== undefined ? Boolean(options.hasNeuralRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tubLength, hasNeuralRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        night_city_slate: { shell: '#3C4452', frame: '#222730', metal: '#B8C4D0', cushion: '#323A46', coolant: '#4AD6EC', ice: '#B8F0FF', glow: '#00E5FF', warn: '#FF9E2C' },
        arasaka_crimson: { shell: '#2E3138', frame: '#1C1E24', metal: '#C6CED6', cushion: '#8E2632', coolant: '#3EC4DF', ice: '#C4EEFF', glow: '#FF3B6B', warn: '#FF9E2C' },
        trauma_mint: { shell: '#DCE8E6', frame: '#36444A', metal: '#BAC8D0', cushion: '#2B6E68', coolant: '#4DE2F0', ice: '#D6F8FF', glow: '#00E5FF', warn: '#FF6B4A' }
    };
    const pal = PALETTES[colorway] || PALETTES.night_city_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tubW = tubLength * S;
    const tubD = 0.86 * S;
    const tubH = 0.60 * S;
    const footH = 0.08 * S;
    const plinthH = 0.11 * S;
    const wallT = 0.085 * S;
    const basinDepth = 0.44 * S;
    const tubBotY = footH + plinthH - 0.015 * S;
    const tubTopY = tubBotY + tubH;
    const chillerW = 0.34 * S;
    const chillerH = 0.54 * S;
    const chillerD = 0.64 * S;
    const lidW = tubW * 0.47;
    const lidD = tubD - 0.03 * S;
    const lidThick = 0.048 * S;
    const lidCenterX = tubW * 0.24;

    const L = strictLayout({
        S, tubW, tubD, tubH, footH, plinthH, wallT, basinDepth,
        tubBotY, tubTopY,
        chillerW, chillerH, chillerD,
        chillerX: -tubW * 0.5 - chillerW * 0.5 + 0.024 * S,
        lidW, lidD, lidThick, lidCenterX,
        lidMaxOpenRad: (72 * Math.PI) / 180,
        drawerW: 0.42 * S, drawerH: 0.14 * S, drawerD: 0.30 * S, drawerStroke: 0.24 * S,
        rFoot: 0.042 * S, rTank: 0.068 * S, rHose: 0.022 * S, rGauge: 0.062 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_tub_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_tub_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_tub_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCushion = makeMat('mat_tub_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matCoolant = makeMat('mat_tub_coolant', 'secondary_trim', {
        color: pal.coolant, roughness: 0.10, metalness: 0.08,
        emissive: pal.coolant, emissiveIntensity: nightMode ? 0.42 : 0.12,
        dayEmissive: pal.coolant, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.coolant, nightEmissiveIntensity: 0.42
    });
    const matIce = makeMat('mat_tub_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.14, metalness: 0.06,
        transparent: true, opacity: 0.74, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_tub_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarn = makeMat('mat_tub_warn', 'secondary_trim', {
        color: pal.warn, roughness: 0.36, metalness: 0.12
    });

    const matPlaque = makeCanvasDecal('mat_tub_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(22 + i * 44, h - 42);
            ctx.lineTo(44 + i * 44, h - 42);
            ctx.lineTo(32 + i * 44, h - 18);
            ctx.lineTo(10 + i * 44, h - 18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EAF6FF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CRYO-09', 26, 72, w - 52);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('NEURAL IMMERSION // -14C', 26, 118, w - 52);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.15, transparent: false });

    const matGauge = makeCanvasDecal('mat_tub_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#141A22';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#B8C4D0'; ctx.lineWidth = 10; ctx.stroke();
        ctx.strokeStyle = '#00E5FF'; ctx.lineWidth = 12;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, Math.PI * 0.78, Math.PI * 1.68); ctx.stroke();
        ctx.strokeStyle = '#FF3B6B'; ctx.lineWidth = 12;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, Math.PI * 1.68, Math.PI * 2.20); ctx.stroke();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - r * 0.52, cy - r * 0.40); ctx.stroke();
        ctx.fillStyle = '#EAF6FF'; ctx.font = 'bold 28px monospace'; ctx.textAlign = 'center';
        ctx.fillText('-14C', cx, cy + r * 0.52, r * 1.2);
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.10 });

    const matScreen = makeCanvasDecal('mat_tub_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0A131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0,229,255,0.22)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
        for (let gy = 32; gy < h; gy += 48) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        const pts = [[24, 150], [92, 150], [122, 92], [148, 210], [180, 126], [218, 150], [312, 150], [344, 78], [372, 206], [404, 146], [488, 146]];
        pts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.stroke();
        ctx.fillStyle = '#EAF6FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('NEURAL SYNC 98.4%', 24, 52, w - 48);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CORE: -14.2C  ICE: OK', 24, h - 26, w - 48);
    }, {
        width: 512, height: 288, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.20 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.night_city_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tub_shell) matByName.mat_tub_shell.color.set(p.shell);
        if (matByName.mat_tub_frame) matByName.mat_tub_frame.color.set(p.frame);
        if (matByName.mat_tub_metal) matByName.mat_tub_metal.color.set(p.metal);
        if (matByName.mat_tub_cushion) matByName.mat_tub_cushion.color.set(p.cushion);
        if (matByName.mat_tub_coolant) {
            matByName.mat_tub_coolant.color.set(p.coolant);
            setDayEmissive(matByName.mat_tub_coolant, p.coolant, 0.12);
            setNightEmissive(matByName.mat_tub_coolant, p.coolant, 0.42);
        }
        if (matByName.mat_tub_glow) {
            matByName.mat_tub_glow.color.set(g);
            setDayEmissive(matByName.mat_tub_glow, g, 0.30);
            setNightEmissive(matByName.mat_tub_glow, g, 1.55);
        }
        if (matByName.mat_tub_screen) {
            setDayEmissive(matByName.mat_tub_screen, g, 0.35);
            setNightEmissive(matByName.mat_tub_screen, g, 1.20);
        }
    });

    // 1. Structural Base Plinth, Continuous Skid Rails & 4 Leveling Feet
    const plinth = markNamedPart(makeMesh(
        'tub_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tubW - 0.06 * S, L.plinthH, L.tubD - 0.08 * S, 0.022 * S, 2, L.smooth)),
        matFrame
    ));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 1.15, 0], [L.rFoot * 1.12, 0.024 * S],
        [L.rFoot * 0.78, 0.036 * S], [L.rFoot * 0.78, L.footH + 0.02 * S], [0, L.footH + 0.02 * S]
    ], 10);
    const footCollarGeo = makeLatheProfile([
        [0, 0.036 * S], [L.rFoot * 0.96, 0.036 * S], [L.rFoot * 0.96, 0.068 * S], [0, 0.068 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.tubW * 0.5 - 0.14 * S);
            const fz = sz * (L.tubD * 0.5 - 0.13 * S);
            const foot = markNamedPart(makeMesh(`tub_foot_${tag}`, footGeo, matFrame));
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`tub_foot_collar_${tag}`, footCollarGeo, matMetal);
            collar.position.set(fx, 0, fz);
            animGroup.add(foot, collar);
        }
        makeStrutBetween(
            `tub_skid_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.tubW * 0.5 - 0.14 * S), L.footH * 0.72, -L.tubD * 0.5 + 0.13 * S],
            [sx * (L.tubW * 0.5 - 0.14 * S), L.footH * 0.72, L.tubD * 0.5 - 0.13 * S],
            0.018 * S, matMetal, { parent: animGroup, embed: 0.016 * S }
        );
    }
    footGeo.dispose();
    footCollarGeo.dispose();

    // 2. Main Hollow Cryo Tub Basin (True +Y Recessed Cavity)
    const tubBasin = markNamedPart(makeMesh(
        'tub_main_basin',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tubW, L.tubH, L.tubD, L.wallT, L.basinDepth, 0.022 * S, { upAxis: '+y' })),
        matShell
    ));
    tubBasin.position.set(0, L.tubBotY + L.tubH * 0.5, 0);
    animGroup.add(tubBasin);

    // Sculpted Upper Rim Collar & Corner Grab Rails
    for (const sz of [-1, 1]) {
        const rimStrip = makeMesh(
            `tub_rim_bumper_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(L.tubW - 0.08 * S, 0.030 * S, 0.044 * S, 0.010 * S, 2, 2.5),
            matFrame
        );
        rimStrip.position.set(0, L.tubTopY - 0.016 * S, sz * (L.tubD * 0.5 - 0.008 * S));
        animGroup.add(rimStrip);
    }
    for (const sx of [-1, 1]) {
        const sideHandle = makeStrutBetween(
            `tub_side_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.tubW * 0.5 + 0.022 * S), L.tubTopY - 0.14 * S, -L.tubD * 0.24],
            [sx * (L.tubW * 0.5 + 0.022 * S), L.tubTopY - 0.14 * S, L.tubD * 0.24],
            0.015 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
        );
        void sideHandle;
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `tub_side_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.tubW * 0.5 - 0.02 * S), L.tubTopY - 0.14 * S, sz * L.tubD * 0.22],
                [sx * (L.tubW * 0.5 + 0.024 * S), L.tubTopY - 0.14 * S, sz * L.tubD * 0.22],
                0.014 * S, matFrame, { parent: animGroup, embed: 0.012 * S }
            );
        }
    }

    // 3. Frosty Coolant Liquid, Stylized Ice Cubes, Headrest Cushion & Drain
    const innerW = L.tubW - L.wallT * 2 - 0.012 * S;
    const innerD = L.tubD - L.wallT * 2 - 0.012 * S;
    const coolantY = L.tubTopY - 0.125 * S;
    const coolantBody = markNamedPart(makeMesh(
        'tub_coolant_surface',
        makeRoundedBox(innerW, 0.06 * S, innerD, 0.012 * S, 1, 2.5),
        matCoolant
    ));
    coolantBody.position.set(0, coolantY - 0.026 * S, 0);
    animGroup.add(coolantBody);

    const iceCubeGeo = makeFaceted(makeRoundedBox(0.095 * S, 0.072 * S, 0.092 * S, 0.016 * S, 1, 2.2));
    const iceCols = 5, iceRows = 3;
    let iceIdx = 0;
    for (let ix = 0; ix < iceCols; ix++) {
        for (let iz = 0; iz < iceRows; iz++) {
            if (ix === 0 && iz === 1) continue;
            iceIdx++;
            const uX = (ix + 0.5) / iceCols;
            const uZ = (iz + 0.5) / iceRows;
            const px = -innerW * 0.42 + uX * innerW * 0.84 + (rand() - 0.5) * 0.05 * S;
            const pz = -innerD * 0.38 + uZ * innerD * 0.76 + (rand() - 0.5) * 0.04 * S;
            const cube = makeMesh(`tub_ice_cube_${iceIdx}`, iceCubeGeo, matIce, false);
            const sc = 0.78 + rand() * 0.44;
            cube.scale.set(sc, 0.75 + rand() * 0.35, sc);
            cube.position.set(px, coolantY + 0.004 * S, pz);
            cube.rotation.set((rand() - 0.5) * 0.32, rand() * Math.PI, (rand() - 0.5) * 0.32);
            animGroup.add(cube);
        }
    }
    iceCubeGeo.dispose();

    const headrest = markNamedPart(makeMesh(
        'tub_ergonomic_headrest',
        makeRoundedBox(0.24 * S, 0.14 * S, innerD * 0.64, 0.048 * S, 2, 2.15),
        matCushion
    ));
    headrest.position.set(-innerW * 0.5 + 0.09 * S, L.tubTopY - 0.055 * S, 0);
    headrest.rotation.z = -0.34;
    animGroup.add(headrest);

    const headrestClamp = makeMesh(
        'tub_headrest_bracket',
        makeRoundedBox(0.08 * S, 0.032 * S, innerD * 0.42, 0.008 * S, 1, 2.5),
        matMetal
    );
    headrestClamp.position.set(-L.tubW * 0.5 + L.wallT * 0.5, L.tubTopY + 0.006 * S, 0);
    animGroup.add(headrestClamp);

    const drainRing = makeMesh(
        'tub_overflow_drain',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S], [0, 0.018 * S]], 10),
        matMetal
    );
    drainRing.rotation.z = Math.PI * 0.5;
    drainRing.position.set(innerW * 0.5 + 0.006 * S, L.tubTopY - 0.075 * S, 0);
    animGroup.add(drainRing);

    // 4. Front Control Bay, Diagnostic Plaque, Status LED & Sliding Cryo-Cartridge Drawer
    const frontZ = L.tubD * 0.5;
    const ledStrip = makeMesh(
        'tub_front_led_strip',
        makeRoundedBox(L.tubW * 0.68, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6),
        matGlow, false
    );
    ledStrip.position.set(0, L.tubBotY + 0.075 * S, frontZ + 0.004 * S);
    animGroup.add(ledStrip);

    const plaqueFrame = markNamedPart(makeMesh(
        'tub_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.21 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
        matFrame
    ));
    plaqueFrame.position.set(-L.tubW * 0.24, L.tubBotY + L.tubH * 0.54, frontZ + 0.012 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('tub_front_plaque_decal', plaqueFrame, matPlaque, [0.38 * S, 0.18 * S], { face: '+z', surfaceOffset: 0.0045 });

    const drawerX = L.tubW * 0.21;
    const drawerY = L.tubBotY + L.tubH * 0.48;
    const drawerBay = makeMesh(
        'tub_drawer_bay_trim',
        makeRecessedPanel(L.drawerW + 0.06 * S, L.drawerH + 0.06 * S, 0.04 * S, 0.026 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' }),
        matFrame
    );
    drawerBay.position.set(drawerX, drawerY, frontZ + 0.006 * S);
    animGroup.add(drawerBay);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cryo_pivot', animGroup, [drawerX, drawerY, frontZ + 0.010 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cryo_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'cryo_drawer_tray',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matMetal
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 + 0.004 * S);
    const drawerFront = makeMesh(
        'cryo_drawer_faceplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
        matShell
    );
    drawerFront.position.set(0, 0, 0.012 * S);
    const drawerPull = makeMesh(
        'cryo_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
        matMetal
    );
    drawerPull.position.set(0, 0, 0.030 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const ampGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.072 * S], [0.014 * S, 0.088 * S], [0, 0.088 * S]], 8);
    for (let i = 0; i < 3; i++) {
        const amp = makeMesh(`cryo_ampoule_${i + 1}`, ampGeo, matGlow, false);
        amp.position.set((-0.10 + i * 0.10) * S, -L.drawerH * 0.34, -L.drawerD * 0.42);
        drawerOff.add(amp);
    }
    ampGeo.dispose();

    // 5. Hinged Half-Span Cryo Splash Lid (Zeroed lid_pivot on Upper-Rear Rim -Z, Clears -X Neural Rig)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.lidCenterX, L.tubTopY + 0.004 * S, -L.tubD * 0.5 + L.wallT * 0.42], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.lidMaxOpenRad, 0, 0] });

    const lidFrame = markNamedPart(makeMesh(
        'cryo_lid_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.lidW, L.lidThick, L.lidD, 0.058 * S, L.lidThick * 0.62, 0.012 * S, { upAxis: '+y' })),
        matShell
    ));
    lidFrame.position.set(0, L.lidThick * 0.5, L.lidD * 0.5 - 0.02 * S);
    const lidGlass = makeMesh(
        'cryo_lid_window',
        makeRoundedBox(L.lidW - 0.10 * S, 0.014 * S, L.lidD - 0.10 * S, 0.006 * S, 1, 2.5),
        matIce, false
    );
    lidGlass.position.set(0, L.lidThick * 0.42, L.lidD * 0.5 - 0.02 * S);
    const lidLatch = makeMesh(
        'cryo_lid_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.032 * S, 0.007 * S, 1, 2.6)),
        matMetal
    );
    lidLatch.position.set(0, L.lidThick + 0.006 * S, L.lidD - 0.052 * S);
    const lidGlowBar = makeMesh(
        'cryo_lid_status_bar',
        makeRoundedBox(L.lidW * 0.46, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.6),
        matGlow, false
    );
    lidGlowBar.position.set(0, L.lidThick + 0.002 * S, L.lidD - 0.088 * S);
    lidOff.add(lidFrame, lidGlass, lidLatch, lidGlowBar);

    for (const hx of [-L.lidW * 0.34, L.lidW * 0.34]) {
        const hingeKnuckle = makeMesh(
            `cryo_lid_hinge_${hx > 0 ? 'l' : 'r'}`,
            makeLatheProfile([[0, -0.028 * S], [0.020 * S, -0.028 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]], 10),
            matMetal
        );
        hingeKnuckle.rotation.z = Math.PI * 0.5;
        hingeKnuckle.position.set(L.lidCenterX + hx, L.tubTopY + 0.004 * S, -L.tubD * 0.5 + L.wallT * 0.42);
        animGroup.add(hingeKnuckle);
    }

    // 6. External Cryo-Chiller Compressor Unit on -X (Head End) + Dial Gauge + Coolant Hoses
    const chillerBody = markNamedPart(makeMesh(
        'cryo_chiller_unit',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chillerW, L.chillerH, L.chillerD, 0.024 * S, 2, L.smooth)),
        matShell
    ));
    chillerBody.position.set(L.chillerX, L.footH + L.chillerH * 0.5, 0);
    const chillerBase = makeMesh(
        'cryo_chiller_base',
        makeRoundedBox(L.chillerW + 0.018 * S, L.footH + 0.025 * S, L.chillerD + 0.018 * S, 0.014 * S, 2, 2.5),
        matFrame
    );
    chillerBase.position.set(L.chillerX, (L.footH + 0.025 * S) * 0.5, 0);
    const chillerVent = makeMesh(
        'cryo_chiller_radiator',
        makeRecessedPanel(0.036 * S, L.chillerH * 0.54, L.chillerD * 0.68, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '-x' }),
        matFrame
    );
    chillerVent.position.set(L.chillerX - L.chillerW * 0.5 - 0.006 * S, L.footH + L.chillerH * 0.44, 0);
    animGroup.add(chillerBody, chillerBase, chillerVent);

    for (let v = 0; v < 4; v++) {
        const louver = makeMesh(`cryo_chiller_louver_${v + 1}`, makeRoundedBox(0.016 * S, 0.018 * S, L.chillerD * 0.58, 0.004 * S, 1, 2.5), matMetal);
        louver.position.set(L.chillerX - L.chillerW * 0.5 - 0.008 * S, L.footH + L.chillerH * (0.28 + v * 0.105), 0);
        animGroup.add(louver);
    }

    const gaugeBezel = markNamedPart(makeMesh(
        'cryo_pressure_gauge',
        makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.028 * S], [L.rGauge * 0.90, 0.032 * S], [0, 0.032 * S]], 12),
        matMetal
    ));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(L.chillerX, L.footH + L.chillerH * 0.72, L.chillerD * 0.5 + 0.004 * S);
    animGroup.add(gaugeBezel);
    mountSurfaceDecal('cryo_pressure_gauge_dial', gaugeBezel, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const valveCap = makeMesh(
        'cryo_purge_valve',
        makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.026 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 10),
        matWarn
    );
    valveCap.position.set(L.chillerX + 0.05 * S, L.footH + L.chillerH - 0.008 * S, -L.chillerD * 0.24);
    animGroup.add(valveCap);

    for (const [idx, hz] of [-0.14 * S, 0.14 * S].entries()) {
        const hosePts = [
            [L.chillerX + L.chillerW * 0.22, L.footH + L.chillerH - 0.015 * S, hz],
            [L.chillerX + L.chillerW * 0.44, L.tubTopY + 0.05 * S, hz],
            [-L.tubW * 0.5 + 0.02 * S, L.tubTopY - 0.02 * S, hz]
        ];
        const hose = makeMesh(`cryo_coolant_hose_${idx + 1}`, makeTaperedTube(hosePts, L.rHose, 14, 8), matFrame);
        animGroup.add(hose);
    }

    // 7. Rear Service Panel, Twin Coolant Canisters & Manifold (-Z Back 3/4 Polish)
    const rearZ = -L.tubD * 0.5;
    const rearPanel = markNamedPart(makeMesh(
        'tub_rear_service_panel',
        makeRecessedPanel(L.tubW * 0.54, L.tubH * 0.58, 0.036 * S, 0.026 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearPanel.position.set(0.10 * S, L.tubBotY + L.tubH * 0.48, rearZ - 0.006 * S);
    animGroup.add(rearPanel);

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.03 * S], [L.rTank, 0.34 * S],
        [L.rTank * 0.72, 0.39 * S], [L.rTank * 0.36, 0.42 * S], [0, 0.42 * S]
    ], 12);
    for (const [idx, tx] of [-0.08 * S, 0.12 * S].entries()) {
        const tank = markNamedPart(makeMesh(`cryo_rear_canister_${idx + 1}`, tankGeo, matMetal));
        tank.position.set(tx, L.tubBotY + 0.06 * S, rearZ - L.rTank - 0.022 * S);
        const strap = makeMesh(`cryo_canister_clamp_${idx + 1}`, makeRoundedBox(L.rTank * 2.2, 0.032 * S, L.rTank * 1.6, 0.008 * S, 1, 2.5), matFrame);
        strap.position.set(tx, L.tubBotY + 0.26 * S, rearZ - L.rTank * 0.75);
        animGroup.add(tank, strap);
        const pipePts = [
            [tx, L.tubBotY + 0.46 * S, rearZ - L.rTank - 0.022 * S],
            [tx, L.tubBotY + 0.50 * S, rearZ - 0.04 * S],
            [tx, L.tubBotY + 0.42 * S, rearZ + 0.02 * S]
        ];
        animGroup.add(makeMesh(`cryo_canister_pipe_${idx + 1}`, makeTaperedTube(pipePts, 0.014 * S, 10, 8), matFrame));
    }
    tankGeo.dispose();

    // 8. Optional Articulated Overhead Neural-Link Rig & Bio-Monitor (Structure Knob)
    if (hasNeuralRig) {
        const mastX = -L.tubW * 0.34;
        const mastZ = rearZ - 0.024 * S;
        const mastBaseY = L.tubBotY + 0.14 * S;
        const mastTopY = L.tubTopY + 0.64 * S;

        const mastMount = markNamedPart(makeMesh(
            'neural_rig_mount',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.09 * S, 0.016 * S, 2, 2.5)),
            matFrame
        ));
        mastMount.position.set(mastX, mastBaseY + 0.12 * S, mastZ + 0.02 * S);
        animGroup.add(mastMount);

        makeStrutBetween('neural_rig_mast', [mastX, mastBaseY + 0.14 * S, mastZ], [mastX, mastTopY, mastZ - 0.04 * S], 0.026 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('neural_rig_boom', [mastX, mastTopY, mastZ - 0.04 * S], [mastX + 0.04 * S, mastTopY + 0.06 * S, -0.02 * S], 0.022 * S, matMetal, { parent: animGroup, embed: 0.02 * S });

        const jointHub = makeMesh('neural_rig_elbow_hub', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.022 * S, 2, 2.4), matFrame);
        jointHub.position.set(mastX, mastTopY, mastZ - 0.04 * S);
        animGroup.add(jointHub);

        // Curved Neural-Link Halo Over Headrest
        const haloPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = -Math.PI * 0.62 + (i / 10) * Math.PI * 1.24;
            haloPts.push([
                mastX + 0.06 * S + Math.cos(ang) * 0.16 * S,
                mastTopY - 0.02 * S,
                Math.sin(ang) * 0.24 * S
            ]);
        }
        const haloArc = markNamedPart(makeMesh('neural_link_halo', makeTaperedTube(haloPts, 0.018 * S, 16, 8), matShell));
        animGroup.add(haloArc);

        for (const [idx, hz] of [-0.21 * S, 0, 0.21 * S].entries()) {
            const node = makeMesh(`neural_sensor_node_${idx + 1}`, makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.4), matGlow, false);
            node.position.set(mastX + (idx === 1 ? 0.22 * S : 0.02 * S), mastTopY - 0.032 * S, hz);
            animGroup.add(node);
        }

        // Angled Bio-Telemetry Monitor on Side Arm
        const monX = mastX + 0.26 * S;
        const monY = L.tubTopY + 0.34 * S;
        const monZ = rearZ + 0.06 * S;
        makeStrutBetween('neural_monitor_arm', [mastX, L.tubTopY + 0.26 * S, mastZ - 0.01 * S], [monX, monY, monZ - 0.02 * S], 0.016 * S, matMetal, { parent: animGroup, embed: 0.015 * S });

        const monHousing = markNamedPart(makeMesh(
            'neural_telemetry_monitor',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.25 * S, 0.042 * S, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' })),
            matFrame
        ));
        monHousing.position.set(monX, monY, monZ);
        monHousing.rotation.set(-0.18, 0.22, 0);
        animGroup.add(monHousing);
        mountSurfaceDecal('neural_telemetry_screen', monHousing, matScreen, [0.36 * S, 0.20 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004
        });

        // Draped Neural Interface Cables
        for (const [idx, cz] of [-0.14 * S, 0.14 * S].entries()) {
            const cablePts = [
                [mastX + 0.02 * S, mastTopY - 0.02 * S, cz],
                [mastX - 0.10 * S, L.tubTopY + 0.26 * S, cz * 1.15],
                [L.chillerX + L.chillerW * 0.30, L.footH + L.chillerH - 0.01 * S, cz * 0.8]
            ];
            animGroup.add(makeMesh(`neural_fiber_cable_${idx + 1}`, makeTaperedTube(cablePts, 0.010 * S, 14, 6), matFrame));
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [-0.08 * S, 0.44 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [L.chillerX, L.footH + L.chillerH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, L.lidThick, L.lidD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_netrunner_tub_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_netrunner_cryo_lid', type: 'box', parentNode: lidOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}