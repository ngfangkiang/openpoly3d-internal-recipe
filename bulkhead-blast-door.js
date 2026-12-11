// Asset: bulkhead_blast_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism (twin prismatic blast leaves + override lever)

export const meta = {
    id: 'bulkhead_blast_door',
    name: 'Bulkhead Blast Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    uvLayout: 'tiling',
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_blast_door', 'manual_override_lever', 'tiling_wall'],
    sceneTags: ['bulkhead', 'blast_door', 'scifi', 'industrial', 'modular', 'corridor', 'security', 'bunker'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'hazard_bunker', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasOverheadActuator: { type: 'boolean', group: 'structure', default: true },
        hasKeypadConsole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sealed Orbital Bulkhead',
            values: { colorway: 'orbital_slate', accentColor: '', wallHeight: 3.0, hasOverheadActuator: true, hasKeypadConsole: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Utility Bulkhead',
            values: { colorway: 'orbital_slate', accentColor: '', wallHeight: 2.6, hasOverheadActuator: false, hasKeypadConsole: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Bunker Gate',
            values: { colorway: 'hazard_bunker', accentColor: '#FF9E2C', wallHeight: 3.4, hasOverheadActuator: true, hasKeypadConsole: true, openAmount: 0.85, nightMode: false }
        },
        night_or_state: {
            label: 'Lockdown Alert Night',
            values: { colorway: 'orbital_slate', accentColor: '#FF3B4E', wallHeight: 3.0, hasOverheadActuator: true, hasKeypadConsole: false, openAmount: 0.35, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cleanroom Med-Bay Door',
            values: { colorway: 'cleanroom_white', accentColor: '#00E5FF', wallHeight: 3.2, hasOverheadActuator: false, hasKeypadConsole: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['corridor_bulkhead_wall', 'industrial_vent_duct_wall', 'airlock_control_terminal', 'cargo_bay_floor_grate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'hazard_bunker', 'cleanroom_white'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasOverheadActuator = options.hasOverheadActuator !== undefined ? Boolean(options.hasOverheadActuator) : true;
    const hasKeypadConsole = options.hasKeypadConsole !== undefined ? Boolean(options.hasKeypadConsole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasOverheadActuator, hasKeypadConsole, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_slate: {
            wall: '#586475', trim: '#39414D', door: '#717E90', hardware: '#B8C4D0',
            rubber: '#282D35', glass: '#8FD3F4', hazardBg: '#E6A82E', accent: '#00E5FF', leverGrip: '#D64545'
        },
        hazard_bunker: {
            wall: '#666B63', trim: '#3D403B', door: '#7E8278', hardware: '#ADB6BF',
            rubber: '#262826', glass: '#9BC8D9', hazardBg: '#E8A525', accent: '#FF9E2C', leverGrip: '#D9483B'
        },
        cleanroom_white: {
            wall: '#DCE3EB', trim: '#7A8696', door: '#C5D0DC', hardware: '#BFCBD6',
            rubber: '#363E4A', glass: '#9DE4FF', hazardBg: '#3D8BFF', accent: '#00E5FF', leverGrip: '#E05252'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        sillH: 0.06,
        dadoH: 0.44,
        corniceH: 0.24,
        doorW: 1.04,
        doorH: 2.04,
        spineW: 0.04,
        shellD: 0.115,
        pocketHalfZ: 0.075,
        leafW: 0.514,
        leafThick: 0.11,
        maxSlide: 0.43,
        openAmount,
        hasOverheadActuator,
        hasKeypadConsole
    });

    const pierInnerW = (L.wallW - L.doorW) * 0.5 - L.spineW;
    const pierH = L.wallH - L.corniceH - L.sillH;
    const headerBotY = L.sillH + L.doorH;
    const headerH = L.wallH - L.corniceH - headerBotY;
    const smoothVal = roleProfile.smoothness || 2.4;

    const matWall = makeMat('mat_bh_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.68, metalness: 0.14, hdrMetalness: 0.32,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_bh_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.08, hdrMetalness: 0.24,
        microTexture: true, microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_bh_door', 'primary_surface', {
        color: pal.door, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.45,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.doorH]
    });
    const matHardware = makeMat('mat_bh_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matRubber = makeMat('mat_bh_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_bh_grip', 'cloth_accent', {
        color: pal.leverGrip, roughness: 0.46, metalness: 0.08,
        microTexture: true, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_bh_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEmissive = makeMat('mat_bh_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalHazard = makeCanvasDecal('decal_bh_hazard', (ctx, w, h) => {
        ctx.fillStyle = pal.hazardBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#20242A';
        const stripeW = w * 0.12;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h * 0.12);
        ctx.fillRect(0, h * 0.88, w, h * 0.12);
    }, { width: 512, height: 128, roughness: 0.62, metalness: 0.06, transparent: false });

    const decalStencil = makeCanvasDecal('decal_bh_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 242, 250, 0.82)';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = 'rgba(235, 242, 250, 0.90)';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SEC-04', w * 0.5, h * 0.48, w - 48);
        ctx.font = 'bold 26px monospace';
        ctx.fillStyle = pal.hazardBg;
        ctx.fillText('BLAST LOCK', w * 0.5, h * 0.78, w - 48);
    }, { width: 256, height: 160, roughness: 0.64, metalness: 0.05, transparent: true });

    const decalGauge = makeCanvasDecal('decal_bh_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#F2F5F8';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B323B';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 8 ? '#D64545' : '#2B323B';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.68, cy + Math.sin(ang) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.88, cy + Math.sin(ang) * rad * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D64545';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.6) * rad * 0.66, cy + Math.sin(-0.6) * rad * 0.66);
        ctx.stroke();
        ctx.fillStyle = '#2B323B';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.52, rad * 1.1);
    }, { width: 256, height: 256, roughness: 0.20, metalness: 0.05, clipCircle: true });

    const decalKeypad = makeCanvasDecal('decal_bh_keypad', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = glowHex;
        ctx.fillRect(18, 18, w - 36, 54);
        ctx.fillStyle = '#0D131A';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(openAmount > 0.1 ? 'OPEN' : 'SEALED', w * 0.5, 54, w - 48);
        ctx.fillStyle = '#2A384A';
        const cols = 3;
        const rows = 4;
        const padX = 24;
        const padY = 92;
        const cellW = (w - padX * 2 - 20) / cols;
        const cellH = (h - padY - 26 - 30) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = r === 3 && c === 2 ? glowHex : '#2E3D50';
                ctx.fillRect(padX + c * (cellW + 10), padY + r * (cellH + 10), cellW, cellH);
            }
        }
    }, {
        width: 256, height: 320, roughness: 0.22, metalness: 0.08, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_bh_wall) matByName.mat_bh_wall.color.set(p.wall);
        if (matByName.mat_bh_trim) matByName.mat_bh_trim.color.set(p.trim);
        if (matByName.mat_bh_door) matByName.mat_bh_door.color.set(p.door);
        if (matByName.mat_bh_hardware) matByName.mat_bh_hardware.color.set(p.hardware);
        if (matByName.mat_bh_glass) matByName.mat_bh_glass.color.set(p.glass);
        if (matByName.mat_bh_grip) matByName.mat_bh_grip.color.set(p.leverGrip);
        if (matByName.mat_bh_emissive) {
            matByName.mat_bh_emissive.color.set(g);
            setDayEmissive(matByName.mat_bh_emissive, g, 0.45);
            setNightEmissive(matByName.mat_bh_emissive, g, 1.65);
        }
        if (matByName.decal_bh_keypad) {
            setDayEmissive(matByName.decal_bh_keypad, g, 0.35);
            setNightEmissive(matByName.decal_bh_keypad, g, 0.95);
        }
    });

    const sillGeo = makeRoundedBox(L.wallW, L.sillH, L.wallD + 0.04, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const sillMesh = markNamedPart(makeMesh('wall_floor_sill', sillGeo, matTrim));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);
    sillGeo.dispose();

    const railChannel = makeMesh('sill_guide_track', makeRoundedBox(L.doorW + 0.08, 0.014, 0.13, 0.004, 1, 2.4), matRubber);
    railChannel.position.set(0, L.sillH + 0.004, 0);
    animGroup.add(railChannel);

    const treadGeo = makeRoundedBox(L.doorW - 0.08, 0.010, 0.022, 0.003, 1, 2.5);
    for (const zOff of [-0.145, -0.105, 0.105, 0.145]) {
        const tread = makeMesh(`sill_tread_${zOff > 0 ? 'f' : 'b'}_${Math.round(Math.abs(zOff) * 100)}`, treadGeo, matHardware);
        tread.position.set(0, L.sillH + 0.005, zOff);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const spineGeo = makeRoundedBox(L.spineW, pierH, L.wallD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const shellGeo = makeRoundedBox(pierInnerW, pierH, L.shellD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(pierInnerW - 0.02, L.dadoH, 0.032, 0.008, 1, smoothVal);
    const bayGeo = makeRecessedPanel(pierInnerW - 0.08, 0.92, 0.036, 0.045, 0.022, 0.006);
    const rBolt = 0.013;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const pierMidX = L.doorW * 0.5 + pierInnerW * 0.5;
    const shellCenterZ = L.pocketHalfZ + L.shellD * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spine = markNamedPart(makeMesh(`bulkhead_spine_${tag}`, spineGeo, matTrim));
        spine.position.set(sgn * (L.wallW * 0.5 - L.spineW * 0.5), L.sillH + pierH * 0.5, 0);
        animGroup.add(spine);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const shell = markNamedPart(makeMesh(`bulkhead_pier_${tag}_${zTag}`, shellGeo, matWall));
            shell.position.set(sgn * pierMidX, L.sillH + pierH * 0.5, zSgn * shellCenterZ);
            animGroup.add(shell);

            const dado = makeMesh(`bulkhead_dado_${tag}_${zTag}`, dadoGeo, matTrim);
            dado.position.set(sgn * pierMidX, L.sillH + L.dadoH * 0.5, zSgn * (L.wallD * 0.5 + 0.014));
            animGroup.add(dado);

            const bay = makeMesh(`bulkhead_panel_${tag}_${zTag}`, bayGeo, matTrim);
            bay.position.set(sgn * pierMidX, L.sillH + L.dadoH + 0.62, zSgn * (L.wallD * 0.5 + 0.016));
            if (zSgn < 0) bay.rotation.y = Math.PI;
            animGroup.add(bay);

            for (const by of [L.sillH + 0.14, L.sillH + L.dadoH - 0.10, L.sillH + L.doorH - 0.18]) {
                const bolt = makeMesh(`pier_bolt_${tag}_${zTag}_${Math.round(by * 100)}`, boltGeo, matHardware);
                bolt.position.set(sgn * (L.wallW * 0.5 - 0.095), by, zSgn * (L.wallD * 0.5 + 0.022));
                animGroup.add(bolt);
            }
        }
    }
    spineGeo.dispose();
    shellGeo.dispose();
    dadoGeo.dispose();
    bayGeo.dispose();

    const headerGeo = makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const headerMesh = markNamedPart(makeMesh('bulkhead_header', headerGeo, matWall));
    headerMesh.position.set(0, headerBotY + headerH * 0.5, 0);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.05, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const corniceMesh = markNamedPart(makeMesh('bulkhead_cornice', corniceGeo, matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    corniceGeo.dispose();

    const corniceRibGeo = makeRoundedBox(0.10, L.corniceH + 0.012, L.wallD + 0.08, 0.008, 1, 2.5);
    for (const rx of [-0.82, -0.34, 0.34, 0.82]) {
        const rib = makeMesh(`cornice_rib_${rx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(rx) * 100)}`, corniceRibGeo, matHardware);
        rib.position.set(rx, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(rib);
    }
    corniceRibGeo.dispose();

    const fOutW = L.doorW * 0.5 + 0.13;
    const fInW = L.doorW * 0.5 - 0.01;
    const fTopY = L.doorH + 0.13;
    const fInTopY = L.doorH - 0.01;
    const chOut = 0.24;
    const chIn = 0.18;
    const archOuter = [
        [-fOutW, 0], [fOutW, 0], [fOutW, fTopY - chOut],
        [fOutW - chOut, fTopY], [-fOutW + chOut, fTopY], [-fOutW, fTopY - chOut]
    ];
    const archHole = [
        [-fInW, -0.02], [-fInW, fInTopY - chIn], [-fInW + chIn, fInTopY],
        [fInW - chIn, fInTopY], [fInW, fInTopY - chIn], [fInW, -0.02]
    ];
    const archFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archOuter, 0.056, 0.012, {
        axis: 'z', cornerRadius: 0.010, bevelSegments: 2, holes: [archHole]
    }));
    for (const zSgn of [-1, 1]) {
        const archFrame = markNamedPart(makeMesh(`bulkhead_arch_frame_${zSgn > 0 ? 'f' : 'b'}`, archFrameGeo, matTrim));
        archFrame.position.set(0, L.sillH, zSgn * (L.wallD * 0.5 + 0.026));
        animGroup.add(archFrame);

        const strip = makeMesh(`header_status_strip_${zSgn > 0 ? 'f' : 'b'}`, makeRoundedBox(0.54, 0.032, 0.024, 0.006, 1, 2.4), matEmissive, false);
        strip.position.set(0, L.sillH + L.doorH + 0.068, zSgn * (L.wallD * 0.5 + 0.054));
        animGroup.add(strip);
    }
    archFrameGeo.dispose();

    const buildBlastLeaf = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [0, L.sillH, 0], {
            role: 'blast_door_slide',
            kind: 'prismatic_slide',
            order: 'XYZ',
            axes: ['x'],
            limitsMeters: side === 'l' ? { x: [0, L.maxSlide] } : { x: [-L.maxSlide, 0] },
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${side}_offset`, { rot: [0, 0, 0], pos: [sgn * openAmount * L.maxSlide, 0, 0] });

        const leafH = L.doorH - 0.02;
        const leafCenterX = sgn * (L.leafW * 0.5 + 0.004);
        const slab = markNamedPart(makeMesh(`blast_leaf_${side}`, makeRoundedBox(L.leafW, leafH, L.leafThick, 0.012, 2, smoothVal), matDoor));
        slab.position.set(leafCenterX, leafH * 0.5 + 0.008, 0);
        off.add(slab);

        const sealStrip = makeMesh(`blast_seal_${side}`, makeRoundedBox(0.016, leafH - 0.04, L.leafThick + 0.010, 0.004, 1, 2.4), matRubber);
        sealStrip.position.set(sgn * 0.010, leafH * 0.5 + 0.008, 0);
        off.add(sealStrip);

        const toothY = side === 'l' ? [0.58, 1.38] : [0.98];
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, -0.10], [0.036, -0.065], [0.036, 0.065], [0, 0.10]], L.leafThick - 0.028, 0.006, { axis: 'z', cornerRadius: 0.005 }));
        for (let ti = 0; ti < toothY.length; ti++) {
            const tooth = makeMesh(`blast_lock_tooth_${side}_${ti + 1}`, toothGeo, matHardware);
            tooth.position.set(sgn * 0.004, toothY[ti], 0);
            if (sgn > 0) tooth.rotation.y = Math.PI;
            off.add(tooth);
        }
        toothGeo.dispose();

        const lowerPanelGeo = makeRecessedPanel(L.leafW - 0.10, 0.68, 0.026, 0.036, 0.016, 0.005);
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.06, 0.056, 0.026, 0.006, 1, 2.6));
        const viewFrameGeo = makeRecessedPanel(0.26, 0.24, 0.030, 0.034, 0.018, 0.005);
        const viewGlassGeo = makeRoundedBox(0.19, 0.17, 0.014, 0.003, 1, 2.2);
        const handleBarGeo = makeRoundedBox(0.024, 0.24, 0.032, 0.006, 1, 2.5);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const zFace = zSgn * (L.leafThick * 0.5);

            const lPanel = makeMesh(`leaf_lower_bay_${side}_${zTag}`, lowerPanelGeo, matTrim);
            lPanel.position.set(leafCenterX, 0.56, zFace + zSgn * 0.008);
            if (zSgn < 0) lPanel.rotation.y = Math.PI;
            off.add(lPanel);

            for (const [ri, ry] of [[1, 0.18], [2, 0.98], [3, 1.84]]) {
                const rib = makeMesh(`leaf_rib_${side}_${zTag}_${ri}`, ribGeo, matTrim);
                rib.position.set(leafCenterX, ry, zFace + zSgn * 0.008);
                off.add(rib);
            }

            const vFrame = makeMesh(`leaf_viewport_frame_${side}_${zTag}`, viewFrameGeo, matTrim);
            vFrame.position.set(leafCenterX, 1.46, zFace + zSgn * 0.010);
            if (zSgn < 0) vFrame.rotation.y = Math.PI;
            off.add(vFrame);

            const vGlass = makeMesh(`leaf_viewport_glass_${side}_${zTag}`, viewGlassGeo, matGlass, false);
            vGlass.position.set(leafCenterX, 1.46, zFace + zSgn * 0.008);
            off.add(vGlass);

            const handle = makeMesh(`leaf_handle_${side}_${zTag}`, handleBarGeo, matHardware);
            handle.position.set(sgn * 0.072, 1.04, zFace + zSgn * 0.018);
            off.add(handle);

            const lockLed = makeMesh(`leaf_lock_led_${side}_${zTag}`, makeRoundedBox(0.020, 0.09, 0.016, 0.004, 1, 2.4), matEmissive, false);
            lockLed.position.set(sgn * 0.040, 1.24, zFace + zSgn * 0.010);
            off.add(lockLed);

            mountSurfaceDecal(`leaf_hazard_${side}_${zTag}`, slab, decalHazard, [L.leafW - 0.06, 0.11], {
                face: zSgn > 0 ? '+z' : '-z',
                surfaceOffset: 0.0045,
                offsetUV: [0, -0.78]
            });

            if (side === 'r' && zSgn > 0) {
                mountSurfaceDecal('leaf_stencil_r_f', slab, decalStencil, [0.28, 0.17], {
                    face: '+z',
                    surfaceOffset: 0.0045,
                    offsetUV: [0, 0.08]
                });
            }
        }

        lowerPanelGeo.dispose();
        ribGeo.dispose();
        viewFrameGeo.dispose();
        viewGlassGeo.dispose();
        handleBarGeo.dispose();

        addAutoCollider(off, { name: `col_door_${side}`, type: 'box', parentNode: off, layer: 'mechanism' });
        return { pivot, off };
    };

    buildBlastLeaf('l');
    buildBlastLeaf('r');

    if (L.hasOverheadActuator) {
        const actY = Math.min(headerBotY + headerH * 0.56, L.wallH - L.corniceH - 0.14);
        const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.18, 0.10, 0.014, 2, smoothVal));
        const cylGeo = makeLatheProfile([
            [0, -0.24], [0.036, -0.24], [0.036, -0.18], [0.026, -0.17],
            [0.026, 0.18], [0.036, 0.19], [0.036, 0.24], [0, 0.24]
        ], 12);
        cylGeo.rotateZ(-Math.PI * 0.5);
        const rBeacon = 0.036;
        const beaconDomeGeo = new THREE.SphereGeometry(rBeacon, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
        const beaconCoreGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.032, 8);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const zAct = zSgn * (L.wallD * 0.5 + 0.056);

            const manifold = markNamedPart(makeMesh(`actuator_manifold_${zTag}`, manifoldGeo, matTrim));
            manifold.position.set(0, actY, zAct);
            animGroup.add(manifold);

            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const cyl = makeMesh(`actuator_cyl_${tag}_${zTag}`, cylGeo, matHardware);
                cyl.position.set(sgn * 0.42, actY, zAct);
                animGroup.add(cyl);

                const clampBox = makeMesh(`actuator_clamp_${tag}_${zTag}`, makeRoundedBox(0.06, 0.11, 0.09, 0.008, 1, 2.5), matTrim);
                clampBox.position.set(sgn * 0.66, actY, zAct);
                animGroup.add(clampBox);

                const pipePts = [
                    [sgn * 0.66, actY, zAct],
                    [sgn * 0.80, actY, zAct],
                    [sgn * 0.84, actY - 0.12, zAct - zSgn * 0.02],
                    [sgn * 0.84, actY - 0.34, zSgn * (L.wallD * 0.5 - 0.01)]
                ];
                const pipeGeo = makeTaperedTube(pipePts, 0.016, { tubularSeg: 12, radialSeg: 8 });
                const pipe = makeMesh(`actuator_conduit_${tag}_${zTag}`, pipeGeo, matRubber);
                animGroup.add(pipe);
                pipeGeo.dispose();
            }

            if (zSgn > 0) {
                const rGauge = 0.056;
                const gaugeBezelGeo = makeLatheProfile([[0, -0.014], [rGauge, -0.014], [rGauge, 0.014], [rGauge * 0.86, 0.020], [0, 0.020]], 16);
                gaugeBezelGeo.rotateX(Math.PI * 0.5);
                const gaugeBezel = markNamedPart(makeMesh('actuator_pressure_gauge', gaugeBezelGeo, matHardware));
                gaugeBezel.position.set(0, actY, zAct + 0.052);
                animGroup.add(gaugeBezel);
                gaugeBezelGeo.dispose();

                mountSurfaceDecal('actuator_gauge_dial', gaugeBezel, decalGauge, [rGauge * 1.62, rGauge * 1.62], {
                    face: '+z', shape: 'circle', surfaceOffset: 0.0045
                });
            }

            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const bBase = makeMesh(`beacon_base_${tag}_${zTag}`, makeRoundedBox(0.09, 0.04, 0.09, 0.008, 1, 2.5), matTrim);
                bBase.position.set(sgn * 0.78, L.wallH - L.corniceH - 0.02, zSgn * (L.wallD * 0.5 + 0.045));
                const bDome = makeMesh(`beacon_dome_${tag}_${zTag}`, beaconDomeGeo, matGlass, false);
                bDome.position.set(sgn * 0.78, L.wallH - L.corniceH - 0.04, zSgn * (L.wallD * 0.5 + 0.045));
                bDome.rotation.x = Math.PI;
                const bCore = makeMesh(`beacon_core_${tag}_${zTag}`, beaconCoreGeo, matEmissive, false);
                bCore.position.set(sgn * 0.78, L.wallH - L.corniceH - 0.055, zSgn * (L.wallD * 0.5 + 0.045));
                animGroup.add(bBase, bDome, bCore);
            }
        }

        manifoldGeo.dispose();
        cylGeo.dispose();
        beaconDomeGeo.dispose();
        beaconCoreGeo.dispose();
    }

    if (L.hasKeypadConsole) {
        const conX = pierMidX;
        const conY = 1.24;
        const conZ = L.wallD * 0.5 + 0.042;

        const consoleBox = markNamedPart(makeMesh('keypad_console_body', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.34, 0.072, 0.012, 2, smoothVal)), matTrim));
        consoleBox.position.set(conX, conY, conZ);
        animGroup.add(consoleBox);

        const screenBezel = makeMesh('keypad_screen_bezel', makeRecessedPanel(0.18, 0.24, 0.022, 0.018, 0.010, 0.004), matHardware);
        screenBezel.position.set(conX, conY + 0.015, conZ + 0.036);
        animGroup.add(screenBezel);

        mountSurfaceDecal('keypad_ui_screen', consoleBox, decalKeypad, [0.145, 0.19], {
            face: '+z', surfaceOffset: 0.013, offsetUV: [0, 0.015]
        });

        const leverMount = makeMesh('override_lever_housing', makeRoundedBox(0.076, 0.12, 0.068, 0.010, 1, 2.5), matTrim);
        leverMount.position.set(conX + 0.15, conY - 0.06, conZ - 0.004);
        animGroup.add(leverMount);

        const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [conX + 0.15, conY - 0.06, conZ + 0.026], {
            role: 'override_lever',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-55, 15] },
            defaultOpenRatio: openAmount
        }));
        const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.85, 0, 0] });
        const leverArm = makeMesh('override_lever_arm', makeRoundedBox(0.018, 0.16, 0.018, 0.004, 1, 2.5), matHardware);
        leverArm.position.set(0, 0.075, 0.024);
        const leverHandle = makeMesh('override_lever_grip', makeRoundedBox(0.078, 0.034, 0.034, 0.010, 2, 2.4), matGrip);
        leverHandle.position.set(0, 0.155, 0.028);
        leverOff.add(leverArm, leverHandle);
    }

    boltGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-pierMidX, 1.56, L.wallD * 0.5 + 0.03], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [L.doorW * 0.5 + (L.wallW - L.doorW) * 0.25, L.wallH * 0.5, 0],
        halfExtents: [(L.wallW - L.doorW) * 0.25, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-(L.doorW * 0.5 + (L.wallW - L.doorW) * 0.25), L.wallH * 0.5, 0],
        halfExtents: [(L.wallW - L.doorW) * 0.25, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_header', type: 'box', parentNode: animGroup,
        center: [0, headerBotY + (L.wallH - headerBotY) * 0.5, 0],
        halfExtents: [L.doorW * 0.5, (L.wallH - headerBotY) * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });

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