// Asset: scratched_tally_marks_wall | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Modular 2.0m prison cellblock wall with hand-scratched tally marks, barred transom vent, iron shackle & utility conduit.

export const meta = {
    id: 'scratched_tally_marks_wall',
    name: 'Scratched Tally Marks Wall',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    uvLayout: 'tiling',
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'environmental_storytelling'],
    sceneTags: ['prison', 'cellblock', 'wall', 'tally_marks', 'modular', 'concrete', 'escape'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cellblock_concrete', options: ['cellblock_concrete', 'dungeon_limestone', 'rust_bunker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        tallyDensity: { type: 'select', group: 'structure', default: 'moderate', options: ['sparse', 'moderate', 'obsessive'] },
        hasBarredVent: { type: 'boolean', group: 'structure', default: true },
        hasWallShackle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cellblock Tally Wall',
            values: { colorway: 'cellblock_concrete', accentColor: '', wallHeight: 3.0, tallyDensity: 'moderate', hasBarredVent: true, hasWallShackle: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Cell Wall',
            values: { colorway: 'cellblock_concrete', accentColor: '', wallHeight: 2.6, tallyDensity: 'sparse', hasBarredVent: false, hasWallShackle: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Obsessive Dungeon Wall',
            values: { colorway: 'dungeon_limestone', accentColor: '', wallHeight: 3.4, tallyDensity: 'obsessive', hasBarredVent: true, hasWallShackle: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lockdown Night Watch',
            values: { colorway: 'cellblock_concrete', accentColor: '#FF9E2C', wallHeight: 3.0, tallyDensity: 'obsessive', hasBarredVent: true, hasWallShackle: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rust Bunker Vent Wall',
            values: { colorway: 'rust_bunker', accentColor: '#00E5FF', wallHeight: 3.2, tallyDensity: 'moderate', hasBarredVent: true, hasWallShackle: false, nightMode: false }
        }
    },
    relatedAssets: ['prison_cell_bars_gate', 'prison_bunk_bed', 'metal_prison_toilet_sink', 'cellblock_security_camera'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cellblock_concrete', 'dungeon_limestone', 'rust_bunker'], 'cellblock_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const tallyDensity = pick(options.tallyDensity, ['sparse', 'moderate', 'obsessive'], 'moderate');
    const hasBarredVent = options.hasBarredVent !== undefined ? Boolean(options.hasBarredVent) : true;
    const hasWallShackle = options.hasWallShackle !== undefined ? Boolean(options.hasWallShackle) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, tallyDensity, hasBarredVent, hasWallShackle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cellblock_concrete: {
            wall: '#7C848E', trim: '#565E68', iron: '#383F48', rust: '#6B4938',
            chalk: '#E9E4D8', scratch: '#D8D3C5', glow: '#FF9E2C', stencil: '#D4A24C'
        },
        dungeon_limestone: {
            wall: '#8B8578', trim: '#635D52', iron: '#343941', rust: '#5E4332',
            chalk: '#EFE9DC', scratch: '#DFD8C6', glow: '#FF9E2C', stencil: '#C9B58C'
        },
        rust_bunker: {
            wall: '#666E75', trim: '#474E55', iron: '#31373F', rust: '#7D4B34',
            chalk: '#E2E6EA', scratch: '#C9D2D8', glow: '#00E5FF', stencil: '#E09B3E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cellblock_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.44;
    const corniceH = 0.22;
    const shaftH = wallHeight - dadoH - corniceH;
    const ventH = 0.30;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        dadoCapH: 0.045,
        corniceH,
        shaftH,
        shaftCenterY: dadoH + shaftH * 0.5,
        ventW: 0.74,
        ventH,
        ventD: 0.11,
        ventRecess: 0.065,
        ventY: dadoH + shaftH - ventH * 0.5 - 0.10,
        tallyW: 1.22,
        tallyH: Math.min(0.94, shaftH * 0.46),
        rPipe: 0.028,
        rBar: 0.012,
        rRing: 0.048,
        rBolt: 0.032,
        rNail: 0.008
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matWall = makeMat('mat_cell_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: weatherMode
    });
    const matTrim = makeMat('mat_cell_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: weatherMode
    });
    const matIron = makeMat('mat_cell_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matRust = makeMat('mat_cell_rust', 'metal_hardware', {
        color: pal.rust, roughness: 0.50, metalness: 0.42, hdrMetalness: 0.68, microKind: 'metal'
    });
    const matChalk = makeMat('mat_cell_chalk', 'secondary_trim', {
        color: pal.chalk, roughness: 0.90, metalness: 0.0
    });
    const matVentGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cellblock_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cell_wall) matByName.mat_cell_wall.color.set(p.wall);
        if (matByName.mat_cell_trim) matByName.mat_cell_trim.color.set(p.trim);
        if (matByName.mat_cell_iron) matByName.mat_cell_iron.color.set(p.iron);
        if (matByName.mat_cell_rust) matByName.mat_cell_rust.color.set(p.rust);
        if (matByName.mat_cell_chalk) matByName.mat_cell_chalk.color.set(p.chalk);
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.14);
            setNightEmissive(matByName.mat_vent_glow, g, 1.45);
        }
    });

    // Primary 3-tier modular wall massing (x = ±1.000m flat mating faces)
    const wallDado = markNamedPart(makeMesh(
        'wall_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);

    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, L.dadoCapH, L.wallD + 0.064, 0.010, 1, smoothVal)),
        matTrim
    ));
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.35, 0);
    animGroup.add(dadoCap);

    const wallShaft = markNamedPart(makeMesh(
        'wall_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matWall
    ));
    wallShaft.position.set(0, L.shaftCenterY, 0);
    animGroup.add(wallShaft);

    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    const corniceCap = makeMesh(
        'wall_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.036, L.wallD + 0.082, 0.008, 1, smoothVal)),
        matTrim
    );
    corniceCap.position.set(0, L.wallH - 0.018, 0);
    animGroup.add(corniceCap);

    // Top-down detail: drainage channel & lifting eye-bolts inset cleanly from ±1.0m
    const topDrain = makeMesh(
        'wall_top_drain',
        makeRoundedBox(1.56, 0.016, 0.064, 0.004, 1, 2.4),
        matIron
    );
    topDrain.position.set(0, L.wallH + 0.002, -0.04);
    animGroup.add(topDrain);

    const eyeGeo = new THREE.TorusGeometry(L.rBolt, 0.010, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolt = makeMesh(`cornice_eyebolt_${tag}`, eyeGeo, matIron);
        bolt.position.set(sgn * 0.62, L.wallH + 0.014, 0.04);
        animGroup.add(bolt);
    }
    eyeGeo.dispose();

    // Inset vertical concrete pilasters (inboard of |x| <= 0.94m)
    const pilasterGeo = makeRoundedBox(0.088, L.shaftH - 0.04, L.wallD + 0.028, 0.010, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * 0.90, L.shaftCenterY, 0);
        animGroup.add(pilaster);
    }
    pilasterGeo.dispose();

    // Anti-tiling masonry relief blocks (outside front tally decal bounds & on back face)
    const ashlarSpecs = [
        [-0.76, L.dadoH + 0.34, L.wallD * 0.5 + 0.004, 0.18, 0.11],
        [0.74, L.dadoH + 0.24, L.wallD * 0.5 + 0.004, 0.20, 0.10],
        [-0.58, L.dadoH + 0.88, -L.wallD * 0.5 - 0.004, 0.24, 0.13],
        [0.44, L.dadoH + 0.52, -L.wallD * 0.5 - 0.004, 0.22, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(
            `wall_ashlar_${i + 1}`,
            makeRoundedBox(aw, ah, 0.022, 0.006, 1, 2.4),
            matTrim
        );
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    // Hero 512px Canvas Decal: Scratched Tally Marks on unobstructed front +Z face
    const matTallyDecal = makeCanvasDecal('decal_tally_marks', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);

        const rowCounts = tallyDensity === 'sparse' ? [3, 2] : tallyDensity === 'obsessive' ? [7, 7, 6, 5] : [5, 5, 3];
        const rows = rowCounts.length;
        const startY = tallyDensity === 'obsessive' ? 68 : tallyDensity === 'sparse' ? 150 : 108;
        const rowStep = tallyDensity === 'obsessive' ? 92 : 110;

        // Subtle dusty chalk smudge backing behind clusters
        for (let r = 0; r < rows; r++) {
            const cols = rowCounts[r];
            const gxStart = Math.max(32, (w - cols * 64) * 0.5);
            const gy = startY + r * rowStep;
            const grad = ctx.createRadialGradient(w * 0.5, gy + 24, 14, w * 0.5, gy + 24, cols * 38);
            grad.addColorStop(0, 'rgba(230, 224, 210, 0.14)');
            grad.addColorStop(1, 'rgba(230, 224, 210, 0.0)');
            ctx.fillStyle = grad;
            ctx.fillRect(16, gy - 18, w - 32, 86);

            for (let c = 0; c < cols; c++) {
                const bx = gxStart + c * 64 + ((r * 13 + c * 7) % 9) - 4;
                const by = gy + ((r * 11 + c * 17) % 10) - 5;
                const isPartial = (r === rows - 1 && c === cols - 1 && tallyDensity !== 'obsessive');
                const strokes = isPartial ? 3 : 4;

                // Dark chiseled groove shadow
                ctx.lineCap = 'round';
                ctx.strokeStyle = 'rgba(24, 27, 32, 0.72)';
                ctx.lineWidth = 4.6;
                for (let s = 0; s < strokes; s++) {
                    const sx = bx + s * 11;
                    const jitterTop = ((s * 7 + c * 3) % 5) - 2;
                    const jitterBot = ((s * 5 + r * 9) % 7) - 3;
                    ctx.beginPath();
                    ctx.moveTo(sx + jitterTop * 0.5, by + jitterTop);
                    ctx.lineTo(sx + jitterBot * 0.7, by + 48 + jitterBot);
                    ctx.stroke();
                }
                if (!isPartial) {
                    ctx.beginPath();
                    ctx.moveTo(bx - 5, by + 40);
                    ctx.lineTo(bx + 39, by + 9);
                    ctx.stroke();
                }

                // Bright chalky scratch highlight
                ctx.strokeStyle = pal.scratch;
                ctx.lineWidth = 2.6;
                for (let s = 0; s < strokes; s++) {
                    const sx = bx + s * 11 - 1.2;
                    const jitterTop = ((s * 7 + c * 3) % 5) - 2;
                    const jitterBot = ((s * 5 + r * 9) % 7) - 3;
                    ctx.beginPath();
                    ctx.moveTo(sx + jitterTop * 0.5, by + jitterTop - 1);
                    ctx.lineTo(sx + jitterBot * 0.7, by + 47 + jitterBot);
                    ctx.stroke();
                }
                if (!isPartial) {
                    ctx.beginPath();
                    ctx.moveTo(bx - 6, by + 39);
                    ctx.lineTo(bx + 38, by + 8);
                    ctx.stroke();
                }
            }
        }

        // Scratched inmate note at bottom
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(24, 27, 32, 0.65)';
        const caption = tallyDensity === 'obsessive' ? 'DAY 125 - DIG EAST' : tallyDensity === 'sparse' ? 'DAY 23' : 'DAY 63 - HOLD ON';
        ctx.fillText(caption, w * 0.5 + 2, h - 42, w - 64);
        ctx.fillStyle = pal.chalk;
        ctx.fillText(caption, w * 0.5, h - 44, w - 64);

        // Scratch underline
        ctx.strokeStyle = pal.scratch;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h - 32);
        ctx.lineTo(w * 0.76, h - 35);
        ctx.stroke();
    }, { width: 512, height: 512, roughness: 0.90, metalness: 0.0, alphaTest: 0.15 });

    mountSurfaceDecal('tally_marks_decal', wallShaft, matTallyDecal, [L.tallyW, L.tallyH], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [-0.03, hasBarredVent ? -0.14 : 0.0]
    });

    // Storytelling props resting on dado cap directly beneath the tally marks
    const carvingNail = markNamedPart(makeMesh(
        'carving_nail',
        new THREE.CylinderGeometry(L.rNail * 0.45, L.rNail, 0.11, 8),
        matRust
    ));
    carvingNail.rotation.set(0, 0.42, Math.PI * 0.5);
    carvingNail.position.set(0.18, L.dadoH + L.dadoCapH * 0.85, L.wallD * 0.5 + 0.012);
    animGroup.add(carvingNail);

    const chalkStub = markNamedPart(makeMesh(
        'chalk_stub',
        makeRoundedBox(0.065, 0.022, 0.024, 0.006, 1, 2.2),
        matChalk
    ));
    chalkStub.rotation.y = -0.35;
    chalkStub.position.set(-0.22, L.dadoH + L.dadoCapH * 0.85, L.wallD * 0.5 + 0.012);
    animGroup.add(chalkStub);

    if (tallyDensity === 'obsessive') {
        const extraChalkSpecs = [
            [-0.31, L.dadoH + L.dadoCapH * 0.84, L.wallD * 0.5 + 0.014, 0.036, 0.018],
            [0.06, L.dadoH + L.dadoCapH * 0.84, L.wallD * 0.5 + 0.015, 0.028, 0.016],
            [0.32, L.dadoH + L.dadoCapH * 0.84, L.wallD * 0.5 + 0.013, 0.042, 0.018]
        ];
        for (let i = 0; i < extraChalkSpecs.length; i++) {
            const [cx, cy, cz, cw, ch] = extraChalkSpecs[i];
            const chip = makeMesh(`chalk_chip_${i + 1}`, makeRoundedBox(cw, ch, 0.018, 0.005, 1, 2.2), matChalk);
            chip.position.set(cx, cy, cz);
            chip.rotation.y = (i - 1) * 0.55;
            animGroup.add(chip);
        }
    }

    // Optional upper recessed barred prison transom vent (structure knob)
    if (hasBarredVent) {
        const ventCenterZ = L.wallD * 0.5 + L.ventRecess - L.ventD * 0.5 + 0.008;
        const ventFrame = markNamedPart(makeMesh(
            'vent_recess_frame',
            makeRecessedPanel(L.ventW, L.ventH, L.ventD, 0.044, L.ventRecess, 0.008),
            matTrim
        ));
        ventFrame.position.set(0, L.ventY, ventCenterZ);
        animGroup.add(ventFrame);

        const ventSill = makeMesh(
            'vent_sill',
            bakeConvexEdgeHighlight(makeRoundedBox(L.ventW + 0.06, 0.036, 0.095, 0.008, 1, 2.5)),
            matTrim
        );
        ventSill.position.set(0, L.ventY - L.ventH * 0.5 - 0.012, L.wallD * 0.5 + 0.032);
        animGroup.add(ventSill);

        const ventGlow = makeMesh(
            'vent_glow_strip',
            makeRoundedBox(L.ventW - 0.11, L.ventH - 0.11, 0.016, 0.004, 1, 2.2),
            matVentGlow,
            false
        );
        ventGlow.position.set(0, L.ventY, ventCenterZ + L.ventD * 0.5 - L.ventRecess + 0.010);
        animGroup.add(ventGlow);

        const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.ventH - 0.05, 8);
        const barZ = ventCenterZ + L.ventD * 0.5 - 0.022;
        for (let b = 0; b < 5; b++) {
            const bx = -0.24 + b * 0.12;
            const bar = makeMesh(`vent_bar_${b + 1}`, barGeo, matIron);
            bar.position.set(bx, L.ventY, barZ);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossBar = makeMesh(
            'vent_crossbar',
            makeRoundedBox(L.ventW - 0.06, 0.024, 0.024, 0.004, 1, 2.5),
            matIron
        );
        crossBar.position.set(0, L.ventY, barZ + 0.010);
        animGroup.add(crossBar);
    }

    // Optional left-side wall shackle + hanging chain & right-side utility conduit (structure knob)
    if (hasWallShackle) {
        const shackleX = -0.74;
        const shackleY = L.dadoH + 1.12;
        const frontZ = L.wallD * 0.5;

        const shacklePlate = markNamedPart(makeMesh(
            'shackle_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.17, 0.032, 0.008, 1, 2.5)),
            matIron
        ));
        shacklePlate.position.set(shackleX, shackleY, frontZ + 0.006);
        animGroup.add(shacklePlate);

        const rivetGeo = new THREE.CylinderGeometry(0.011, 0.013, 0.018, 8);
        const rivetPos = [[-0.048, 0.056], [0.048, 0.056], [-0.048, -0.056], [0.048, -0.056]];
        for (let i = 0; i < rivetPos.length; i++) {
            const rv = makeMesh(`shackle_rivet_${i + 1}`, rivetGeo, matRust);
            rv.rotation.x = Math.PI * 0.5;
            rv.position.set(shackleX + rivetPos[i][0], shackleY + rivetPos[i][1], frontZ + 0.022);
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        const staple = makeMesh(
            'shackle_staple',
            makeRoundedBox(0.042, 0.048, 0.048, 0.008, 1, 2.4),
            matIron
        );
        staple.position.set(shackleX, shackleY, frontZ + 0.026);
        animGroup.add(staple);

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011, 6, 14);
        const shackleRing = markNamedPart(makeMesh('shackle_ring', ringGeo, matRust));
        shackleRing.position.set(shackleX, shackleY - 0.036, frontZ + 0.046);
        shackleRing.rotation.x = 0.18;
        animGroup.add(shackleRing);
        ringGeo.dispose();

        const linkGeo = new THREE.TorusGeometry(0.026, 0.008, 6, 10);
        for (let k = 0; k < 3; k++) {
            const link = makeMesh(`chain_link_${k + 1}`, linkGeo, matIron);
            link.position.set(shackleX, shackleY - 0.104 - k * 0.040, frontZ + 0.048);
            link.rotation.y = (k % 2) * (Math.PI * 0.5);
            animGroup.add(link);
        }
        linkGeo.dispose();

        // Right-side vertical utility conduit pipe + clamps
        const pipeX = 0.74;
        const pipeZ = frontZ + L.rPipe + 0.006;
        const pipeLen = L.shaftH + 0.08;
        const conduitPipe = markNamedPart(makeMesh(
            'conduit_pipe',
            new THREE.CylinderGeometry(L.rPipe, L.rPipe, pipeLen, 10),
            matRust
        ));
        conduitPipe.position.set(pipeX, L.shaftCenterY, pipeZ);
        animGroup.add(conduitPipe);

        const clampGeo = makeRoundedBox(0.11, 0.042, 0.076, 0.008, 1, 2.4);
        const clampFracs = [0.18, 0.52, 0.84];
        for (let c = 0; c < clampFracs.length; c++) {
            const cl = makeMesh(`conduit_clamp_${c + 1}`, clampGeo, matIron);
            cl.position.set(pipeX, L.dadoH + L.shaftH * clampFracs[c], frontZ + 0.028);
            animGroup.add(cl);
        }
        clampGeo.dispose();

        const coupling = makeMesh(
            'conduit_coupling',
            new THREE.CylinderGeometry(L.rPipe * 1.32, L.rPipe * 1.32, 0.075, 10),
            matIron
        );
        coupling.position.set(pipeX, L.dadoH + L.shaftH * 0.66, pipeZ);
        animGroup.add(coupling);
    }

    // Back-3/4 detail (-Z): concrete formwork tie-rod plates, steel rail, junction box & stencil decal
    const backZ = -L.wallD * 0.5;
    const tieGeo = makeRoundedBox(0.095, 0.095, 0.026, 0.008, 1, 2.5);
    const tieCoords = [
        [-0.58, L.dadoH + L.shaftH * 0.28],
        [0.58, L.dadoH + L.shaftH * 0.28],
        [-0.58, L.dadoH + L.shaftH * 0.78],
        [0.58, L.dadoH + L.shaftH * 0.78]
    ];
    for (let i = 0; i < tieCoords.length; i++) {
        const plate = makeMesh(`back_tieplate_${i + 1}`, tieGeo, matIron);
        plate.position.set(tieCoords[i][0], tieCoords[i][1], backZ - 0.005);
        animGroup.add(plate);
    }
    tieGeo.dispose();

    const backRail = makeMesh(
        'back_rail',
        makeRoundedBox(1.66, 0.056, 0.042, 0.008, 1, 2.5),
        matIron
    );
    backRail.position.set(0, L.dadoH + L.shaftH * 0.50, backZ - 0.012);
    animGroup.add(backRail);

    const junctionBox = markNamedPart(makeMesh(
        'back_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.30, 0.095, 0.012, 1, 2.5)),
        matRust
    ));
    junctionBox.position.set(-0.42, L.dadoH + L.shaftH * 0.50, backZ - 0.036);
    animGroup.add(junctionBox);

    const matCellIdDecal = makeCanvasDecal('decal_cell_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(32, 36, 42, 0.72)';
        ctx.fillRect(10, 18, w - 20, h - 36);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 4;
        ctx.strokeRect(16, 24, w - 32, h - 48);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CELL 04-B', w * 0.5, h * 0.62, w - 48);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.04, alphaTest: 0.15 });

    mountSurfaceDecal('cell_id_decal', wallShaft, matCellIdDecal, [0.48, 0.22], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0.24, 0.22]
    });

    // Standard modular sockets & architecture collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + 1.12, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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