// Asset: mitochondria_power_cell | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Bio-Lab Cutaway Mitochondria Power Cell Showcase with Cristae Folds & Orbiting ATP Core
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'mitochondria_power_cell',
    name: 'Mitochondria Power Cell',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'science_model'],
    sceneTags: ['science', 'biology', 'mitochondria', 'atp', 'power_cell', 'lab', 'education', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bio_amber', options: ['bio_amber', 'clinical_cyan', 'chlorophyll_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cellLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.04 },
        cristaeCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 6, step: 1 },
        hasAtpOrbit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bio-Amber ATP Cell', values: { colorway: 'bio_amber', accentColor: '', cellLength: 0.78, cristaeCount: 5, hasAtpOrbit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinical Specimen', values: { colorway: 'clinical_cyan', accentColor: '', cellLength: 0.62, cristaeCount: 3, hasAtpOrbit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bio-Reactor Cell', values: { colorway: 'bio_amber', accentColor: '#FF9E2C', cellLength: 0.94, cristaeCount: 6, hasAtpOrbit: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Night Mode', values: { colorway: 'clinical_cyan', accentColor: '#00E5FF', cellLength: 0.82, cristaeCount: 5, hasAtpOrbit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chlorophyll Lab Cutaway', values: { colorway: 'chlorophyll_mint', accentColor: '#3FB950', cellLength: 0.70, cristaeCount: 4, hasAtpOrbit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dna_helix_holo_stand', 'chloroplast_solar_pod', 'atp_synthase_turbine', 'eukaryotic_cell_diorama'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bio_amber', 'clinical_cyan', 'chlorophyll_mint'], 'bio_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cellLength = clamp(options.cellLength, 0.62, 0.94, 0.78);
    const cristaeCount = clampInt(options.cristaeCount, 3, 6, 5);
    const hasAtpOrbit = options.hasAtpOrbit !== undefined ? Boolean(options.hasAtpOrbit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cellLength, cristaeCount, hasAtpOrbit, nightMode, scale: S });

    const PALETTES = {
        bio_amber: {
            membrane: '#D95D43', cristae: '#F29F58', matrix: '#4A202A',
            metal: '#B8C4D0', brass: '#D4A24C', plinth: '#262C36', glow: '#FF9E2C'
        },
        clinical_cyan: {
            membrane: '#2F6FD6', cristae: '#6EC8F5', matrix: '#1A2D46',
            metal: '#DCE4EC', brass: '#B8C4D0', plinth: '#222832', glow: '#00E5FF'
        },
        chlorophyll_mint: {
            membrane: '#3B8C5A', cristae: '#80D488', matrix: '#1D3A2A',
            metal: '#C6D2DC', brass: '#D4A24C', plinth: '#242D2A', glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bio_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const cellLenScaled = cellLength * S;
    const rCellVal = 0.215 * S;
    const L = strictLayout({
        S,
        plinthW: Math.max(0.74 * S, cellLenScaled * 0.96),
        plinthH: 0.16 * S,
        plinthD: 0.52 * S,
        cellLen: cellLenScaled,
        halfLen: cellLenScaled * 0.5,
        rCell: rCellVal,
        cellY: 0.16 * S + 0.44 * S,
        archY: 0.048 * S,
        rimHalfW: cellLenScaled * 0.37,
        rimHalfH: rCellVal * 0.72,
        rimDepth: 0.056 * S,
        rimZ: rCellVal * 0.50,
        matrixZ: rCellVal * 0.38,
        rCap: rCellVal * 0.42,
        capLen: 0.088 * S,
        rOrbit: Math.max(cellLenScaled * 0.56, 0.48 * S),
        rCore: 0.076 * S,
        cristaeCount
    });

    const matMembrane = makeMat('mat_mito_membrane', 'primary_surface', {
        color: pal.membrane, roughness: 0.44, metalness: 0.05,
        microKind: 'hide_wrinkle', hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.25
    });
    const matCristae = makeMat('mat_mito_cristae', 'organic_skin', {
        color: pal.cristae, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matMatrix = makeMat('mat_mito_matrix', 'secondary_trim', {
        color: pal.matrix, roughness: 0.58, metalness: 0.06
    });
    const matMetal = makeMat('mat_mito_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_mito_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_mito_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mito_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mito_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bio_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mito_membrane) matByName.mat_mito_membrane.color.set(p.membrane);
        if (matByName.mat_mito_cristae) matByName.mat_mito_cristae.color.set(p.cristae);
        if (matByName.mat_mito_matrix) matByName.mat_mito_matrix.color.set(p.matrix);
        if (matByName.mat_mito_metal) matByName.mat_mito_metal.color.set(p.metal);
        if (matByName.mat_mito_brass) matByName.mat_mito_brass.color.set(p.brass);
        if (matByName.mat_mito_plinth) matByName.mat_mito_plinth.color.set(p.plinth);
        if (matByName.mat_mito_glow) {
            matByName.mat_mito_glow.color.set(g);
            setDayEmissive(matByName.mat_mito_glow, g, 0.40);
            setNightEmissive(matByName.mat_mito_glow, g, 1.55);
        }
    });

    // 1. Laboratory Telemetry Plinth & Feet
    const plinth = markNamedPart(makeMesh(
        'mito_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckTrim = makeMesh(
        'mito_plinth_deck',
        makeRoundedBox(L.plinthW - 0.08 * S, 0.026 * S, L.plinthD - 0.08 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    );
    deckTrim.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(deckTrim);

    const footGeo = makeRoundedBox(0.10 * S, 0.028 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`mito_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Front Telemetry Plaque Console + 512px Bio-Readout Decal
    const plaqueHousing = markNamedPart(makeMesh(
        'mito_telemetry_console',
        makeRoundedBox(0.36 * S, 0.098 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_mito_telemetry_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('ATP POWER CELL', 28, 56, 310);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('38 ATP // 180 mV', 28, 96, 260);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#2E3B4E';
            ctx2d.fillRect(360 + i * 20, 34, 14, 92);
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        for (let x = 28; x <= 330; x += 12) {
            const y = 128 + Math.sin(x * 0.09) * 10;
            if (x === 28) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('mito_telemetry_screen', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Plinth Power Bus & Vent Recess (Back 3/4 Polish)
    const rearVent = makeMesh(
        'mito_plinth_rear_vent',
        makeRecessedPanel(L.plinthW * 0.46, L.plinthH * 0.56, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S),
        matMetal
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.010 * S);
    animGroup.add(rearVent);

    const rearPostGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.040 * S, 8);
    for (const sx of [-1, 1]) {
        const post = makeMesh(`mito_rear_terminal_${sx > 0 ? 'l' : 'r'}`, rearPostGeo, matBrass);
        post.rotation.x = Math.PI * 0.5;
        post.position.set(sx * (L.plinthW * 0.34), L.plinthH * 0.5, -L.plinthD * 0.5 - 0.008 * S);
        animGroup.add(post);
    }
    rearPostGeo.dispose();

    // 2. Twin Cradle Pylons & Central Induction Column
    const cradleX = L.halfLen * 0.56;
    const collarGeo = makeRoundedBox(0.11 * S, 0.034 * S, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const collar = makeMesh(`mito_cradle_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(sx * cradleX, L.plinthH + 0.024 * S, -0.02 * S);
        animGroup.add(collar);
        makeStrutBetween(
            `mito_cradle_pylon_${tag}`,
            [sx * cradleX, L.plinthH + 0.02 * S, -0.02 * S],
            [sx * (cradleX * 0.90), L.cellY - L.rCell * 0.72, -0.02 * S],
            [0.026 * S, 0.020 * S],
            matMetal,
            { embed: 0.024 * S, radialSeg: 10, parent: animGroup }
        );
    }
    collarGeo.dispose();

    const inductionStem = markNamedPart(makeMesh(
        'mito_induction_stem',
        makeRoundedBox(0.11 * S, L.cellY - L.plinthH - L.rCell * 0.65, 0.11 * S, 0.024 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    inductionStem.position.set(0, (L.plinthH + (L.cellY - L.rCell * 0.65)) * 0.5, -0.015 * S);
    animGroup.add(inductionStem);

    const coilGeo = new THREE.TorusGeometry(0.078 * S, 0.014 * S, 8, 20);
    const inductionCoil = makeMesh('mito_induction_coil', coilGeo, matBrass);
    inductionCoil.rotation.x = Math.PI * 0.5;
    inductionCoil.position.set(0, L.plinthH + 0.13 * S, -0.015 * S);
    animGroup.add(inductionCoil);
    coilGeo.dispose();

    // 3. Hero Mitochondria Organelle Group
    const cellGroup = makeGroup('mito_organelle_group');
    cellGroup.position.set(0, L.cellY, 0);
    animGroup.add(cellGroup);

    // Bean-Shaped Outer Membrane Shell via makeLoftSurface along +X
    const shellPath = [];
    const shellStations = [];
    const nPts = 9;
    for (let i = 0; i < nPts; i++) {
        const t = i / (nPts - 1);
        const x = -L.halfLen + t * L.cellLen;
        const arch = Math.sin(t * Math.PI) * L.archY;
        const zBow = -0.022 * S - Math.cos((t - 0.5) * Math.PI) * 0.014 * S;
        shellPath.push([x, arch, zBow]);
        const env = Math.pow(Math.sin(t * Math.PI), 0.42);
        const rScale = Math.max(0.09, env);
        shellStations.push({
            t,
            profile: 'circle',
            scaleX: L.rCell * rScale,
            scaleY: L.rCell * 0.88 * rScale
        });
    }
    const outerShell = markNamedPart(makeMesh(
        'mito_outer_membrane',
        makeLoftSurface(shellPath, shellStations, {
            tubularSeg: 20, radialSeg: 16,
            normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        }),
        matMembrane
    ));
    cellGroup.add(outerShell);

    // Cutaway Outer-to-Inner Membrane Rim (Hollow Beveled Stadium Ring)
    const rimOuterPts = [];
    const rimInnerPts = [];
    const rimSegs = 24;
    const wallW = 0.044 * S;
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const beanBend = Math.cos(ca * Math.PI * 0.5) * (L.archY * 0.65);
        rimOuterPts.push([ca * L.rimHalfW, sa * L.rimHalfH + beanBend]);
    }
    for (let i = rimSegs - 1; i >= 0; i--) {
        const a = (i / rimSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const beanBend = Math.cos(ca * Math.PI * 0.5) * (L.archY * 0.65);
        rimInnerPts.push([ca * (L.rimHalfW - wallW), sa * (L.rimHalfH - wallW) + beanBend]);
    }
    const cutawayRim = markNamedPart(makeMesh(
        'mito_cutaway_rim',
        makeBeveledExtrude(rimOuterPts, L.rimDepth, 0.010 * S, {
            axis: 'z', holes: [rimInnerPts], bevelSegments: 3, smoothBevel: true
        }),
        matCristae
    ));
    cutawayRim.position.set(0, 0, L.rimZ);
    cellGroup.add(cutawayRim);

    // Recessed Mitochondrial Matrix Floor
    const floorPts = [];
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const beanBend = Math.cos(ca * Math.PI * 0.5) * (L.archY * 0.65);
        floorPts.push([ca * (L.rimHalfW - wallW * 0.55), sa * (L.rimHalfH - wallW * 0.55) + beanBend]);
    }
    const matrixFloor = markNamedPart(makeMesh(
        'mito_matrix_floor',
        makeBeveledExtrude(floorPts, 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }),
        matMatrix
    ));
    matrixFloor.position.set(0, 0, L.matrixZ);
    cellGroup.add(matrixFloor);

    // 4. Sculpted 3D Undulating Cristae Folds (Parametric by cristaeCount 3..6)
    const innerSpanX = (L.rimHalfW - wallW - 0.025 * S) * 1.82;
    const innerH = L.rimHalfH - wallW - 0.010 * S;
    for (let i = 0; i < L.cristaeCount; i++) {
        const u = L.cristaeCount === 1 ? 0.5 : i / (L.cristaeCount - 1);
        const xBase = -innerSpanX * 0.5 + u * innerSpanX;
        const fromTop = i % 2 === 0 ? 1 : -1;
        const envX = Math.sqrt(Math.max(0.28, 1 - Math.pow((u - 0.5) * 1.72, 2)));
        const yRoot = fromTop * innerH * envX + L.archY * 0.45 * envX;
        const yTip = -fromTop * (innerH * 0.28) * envX + L.archY * 0.35 * envX;
        const waveX = (i % 2 === 0 ? 1 : -1) * 0.018 * S;
        const zFold = L.rimZ + 0.008 * S;
        const foldPts = [
            [xBase, yRoot, zFold - 0.012 * S],
            [xBase + waveX, (yRoot * 0.62 + yTip * 0.38), zFold + 0.012 * S],
            [xBase - waveX * 0.7, (yRoot * 0.25 + yTip * 0.75), zFold + 0.018 * S],
            [xBase + waveX * 0.3, yTip, zFold + 0.008 * S]
        ];
        const foldGeo = makeTaperedTube(
            foldPts,
            [0.018 * S, 0.022 * S, 0.020 * S, 0.016 * S],
            12, 8, { normalHint: [0, 0, 1] }
        );
        const foldMesh = makeMesh(`mito_cristae_fold_${i + 1}`, foldGeo, matCristae);
        cellGroup.add(foldMesh);
    }

    // Mitochondrial DNA Plasmid Ring & Ribosome Granules inside Matrix
    const mtdnaGeo = new THREE.TorusGeometry(0.036 * S, 0.007 * S, 6, 18);
    const mtdna = makeMesh('mito_dna_plasmid', mtdnaGeo, matBrass);
    mtdna.position.set(-L.rimHalfW * 0.48, L.archY * 0.45, L.rimZ + 0.016 * S);
    mtdna.rotation.set(0.18, 0.22, 0);
    cellGroup.add(mtdna);
    mtdnaGeo.dispose();

    const riboGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const riboOffsets = [
        [-0.36, 0.22], [-0.18, -0.34], [0.22, 0.32], [0.42, -0.18], [0.06, -0.40]
    ];
    for (let i = 0; i < riboOffsets.length; i++) {
        const [rx, ry] = riboOffsets[i];
        const ribo = makeMesh(`mito_ribosome_${i + 1}`, riboGeo, matBrass);
        ribo.position.set(rx * L.rimHalfW, ry * L.rimHalfH + L.archY * 0.45, L.rimZ + 0.018 * S);
        cellGroup.add(ribo);
    }
    riboGeo.dispose();

    // 5. Bio-Battery Electrode End-Caps (+X Anode & -X Cathode)
    const capProfile = [
        [0, 0],
        [L.rCap * 0.96, 0],
        [L.rCap * 1.04, L.capLen * 0.22],
        [L.rCap * 0.98, L.capLen * 0.58],
        [L.rCap * 0.68, L.capLen * 0.68],
        [L.rCap * 0.62, L.capLen * 0.94],
        [L.rCap * 0.42, L.capLen],
        [0, L.capLen]
    ];
    const capGeo = makeLatheProfile(capProfile, 16);
    const poleRingGeo = new THREE.TorusGeometry(L.rCap * 0.84, 0.011 * S, 8, 20);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'anode_l' : 'cathode_r';
        const cap = markNamedPart(makeMesh(`mito_electrode_${tag}`, capGeo, sx > 0 ? matBrass : matMetal));
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        cap.position.set(sx * (L.halfLen - 0.028 * S), 0.004 * S, -0.022 * S);
        cellGroup.add(cap);

        const pRing = makeMesh(`mito_electrode_ring_${tag}`, poleRingGeo, sx > 0 ? matMetal : matBrass);
        pRing.rotation.y = Math.PI * 0.5;
        pRing.position.set(sx * (L.halfLen - 0.012 * S), 0.004 * S, -0.022 * S);
        cellGroup.add(pRing);
    }
    capGeo.dispose();
    poleRingGeo.dispose();

    // 6. Rear Structural Membrane Ribs & Lab Glass Rim Clamps (Back 3/4 & Top-Down Polish)
    for (let i = 0; i < 3; i++) {
        const xRib = (i - 1) * (L.halfLen * 0.46);
        const ribPts = [];
        const rLocal = L.rCell * (i === 1 ? 1.01 : 0.92);
        const yOff = i === 1 ? L.archY : L.archY * 0.65;
        for (let k = 0; k <= 8; k++) {
            const ang = -Math.PI * 0.42 + (k / 8) * Math.PI * 0.84;
            ribPts.push([
                xRib,
                yOff + Math.sin(ang) * rLocal,
                -0.022 * S - Math.cos(ang) * (rLocal * 0.90)
            ]);
        }
        const ribMesh = makeMesh(
            `mito_rear_rib_${i + 1}`,
            makeTaperedTube(ribPts, 0.014 * S, 12, 8, { normalHint: [1, 0, 0] }),
            matMetal
        );
        cellGroup.add(ribMesh);
    }

    const clampGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.040 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const clampMesh = makeMesh(`mito_rim_clamp_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clampGeo, matBrass);
            clampMesh.position.set(
                sx * (L.rimHalfW * 0.72),
                sy * (L.rimHalfH * 0.86) + L.archY * 0.35,
                L.rimZ + L.rimDepth * 0.46
            );
            clampMesh.rotation.z = sx * sy * -0.35;
            cellGroup.add(clampMesh);
        }
    }
    clampGeo.dispose();

    // Subtle Protective Curved Lab Glass Shield over Cutaway Rim
    const glassLens = makeMesh(
        'mito_glass_shield',
        makeBeveledExtrude(floorPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }),
        matGlass,
        false
    );
    glassLens.position.set(0, 0, L.rimZ + L.rimDepth * 0.74);
    cellGroup.add(glassLens);

    // 7. Bioluminescent ATP Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cellY + L.archY * 0.55, L.rimZ + L.rimDepth * 0.92 + 0.045 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const coreCrystal = makeMesh(
        'mito_atp_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    );
    corePivot.add(coreCrystal);
    const coreCollarGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.009 * S, 6, 18);
    const coreCollar = makeMesh('mito_atp_core_collar', coreCollarGeo, matBrass);
    coreCollar.rotation.x = Math.PI * 0.35;
    corePivot.add(coreCollar);
    coreCollarGeo.dispose();

    // 8. Orbiting ATP Phosphate Ring (ring_1_pivot, toggled by hasAtpOrbit)
    if (hasAtpOrbit) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cellY + L.archY * 0.35, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitTilt = makeGroup('mito_orbit_tilt');
        orbitTilt.rotation.set(0.36, 0, -0.18);
        ringPivot.add(orbitTilt);

        const trackGeo = new THREE.TorusGeometry(L.rOrbit, 0.012 * S, 8, 32);
        const trackMesh = makeMesh('mito_atp_orbit_track', trackGeo, matMetal);
        trackMesh.rotation.x = Math.PI * 0.5;
        orbitTilt.add(trackMesh);
        trackGeo.dispose();

        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.036 * S, 0)));
        const orbBandGeo = new THREE.TorusGeometry(0.042 * S, 0.007 * S, 6, 14);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            const ox = Math.cos(ang) * L.rOrbit;
            const oz = Math.sin(ang) * L.rOrbit;
            const orb = makeMesh(`mito_atp_orb_${i + 1}`, orbGeo, matGlow, false);
            orb.position.set(ox, 0, oz);
            orbitTilt.add(orb);
            const band = makeMesh(`mito_atp_orb_band_${i + 1}`, orbBandGeo, matBrass);
            band.position.set(ox, 0, oz);
            band.rotation.x = Math.PI * 0.5;
            orbitTilt.add(band);
        }
        orbGeo.dispose();
        orbBandGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.cellY + L.rCell + L.archY + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('power_port_l', animGroup, [L.halfLen + L.capLen - 0.02 * S, L.cellY, -0.022 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port', 'vfx_muzzle']
    });

    addAutoCollider(plinth, { name: 'col_mito_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(cellGroup, { name: 'col_mito_organelle', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}