// Asset: cloning_chamber_machine | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Sci-fi biotech cloning chamber with rotating centrifuge crown, DNA helix core, rear filtration pack, and optional diagnostics console.

export const meta = {
    id: 'cloning_chamber_machine',
    name: 'Cloning Chamber Machine',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'bio_stasis_chamber'],
    sceneTags: ['cloning', 'chamber', 'biotech', 'scifi', 'machinery', 'laboratory', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'cyber_obsidian', 'bio_hazard_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chamberHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.1 },
        strutCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Lab Standard',
            values: { colorway: 'clinical_white', accentColor: '', chamberHeight: 1.25, strutCount: 3, hasControlConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stasis Pod',
            values: { colorway: 'cyber_obsidian', accentColor: '', chamberHeight: 0.95, strutCount: 2, hasControlConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Bio-Reactor',
            values: { colorway: 'bio_hazard_olive', accentColor: '', chamberHeight: 1.55, strutCount: 4, hasControlConsole: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Active Night Synthesis',
            values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', chamberHeight: 1.25, strutCount: 4, hasControlConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimal Dual-Rib Unit',
            values: { colorway: 'clinical_white', accentColor: '#3FB950', chamberHeight: 1.35, strutCount: 2, hasControlConsole: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cryo_stasis_pod', 'bio_centrifuge_extractor', 'gene_sequencer_console', 'hazmat_decontamination_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'cyber_obsidian', 'bio_hazard_olive'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chamberHeight = clamp(options.chamberHeight, 0.95, 1.55, 1.25);
    const strutCount = clampInt(options.strutCount, 2, 4, 3);
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chamberHeight, strutCount, hasControlConsole, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        clinical_white: {
            shell: '#DCE4EC',
            frame: '#3A414A',
            steel: '#B8C4D0',
            base: '#252A32',
            fluid: '#1E6E78',
            specimen: '#D8F2F6',
            glow: '#00E5FF'
        },
        cyber_obsidian: {
            shell: '#2F3642',
            frame: '#1E232B',
            steel: '#9AA8B8',
            base: '#191D24',
            fluid: '#2B2258',
            specimen: '#E2D8F8',
            glow: '#FF3B6B'
        },
        bio_hazard_olive: {
            shell: '#4B5B46',
            frame: '#333A34',
            steel: '#D4A24C',
            base: '#232824',
            fluid: '#255E3A',
            specimen: '#D9F2DC',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.24 * S;
    const collarH = 0.22 * S;
    const tankH = chamberHeight * S;
    const tankBotY = baseH + collarH;
    const tankTopY = tankBotY + tankH;
    const crownH = 0.28 * S;
    const crownTopY = tankTopY + crownH;

    const L = strictLayout({
        S,
        baseH,
        collarH,
        tankH,
        tankBotY,
        tankMidY: tankBotY + tankH * 0.5,
        tankTopY,
        crownH,
        crownTopY,
        rBase: 0.66 * S,
        rCollar: 0.52 * S,
        rTank: 0.38 * S,
        rFluid: 0.34 * S,
        rStrutRing: 0.49 * S,
        rRotor: 0.50 * S,
        rCanister: 0.105 * S,
        rHelix: 0.14 * S,
        portX: 0.62 * S,
        portY: baseH + collarH * 0.52,
        consoleX: 0.74 * S,
        consoleZ: 0.42 * S,
        strutCount,
        hasControlConsole
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const radialHi = lodSeg(24, 14);
    const radialMed = lodSeg(16, 10);
    const radialLo = lodSeg(10, 6);

    const matBase = makeMat('mat_clone_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matShell = makeMat('mat_clone_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.08, hdrMetalness: 0.20, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_clone_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_clone_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_clone_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_clone_glass', 'glass_clear', {
        color: '#9BE4FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matFluid = makeMat('mat_clone_fluid', 'primary_surface', {
        color: pal.fluid, roughness: 0.16, metalness: 0.06, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.34 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.34, nightUseAccent: true
    });
    const matSpecimen = makeMat('mat_clone_specimen', 'organic_skin', {
        color: pal.specimen, roughness: 0.42, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_clone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clone_base) matByName.mat_clone_base.color.set(p.base);
        if (matByName.mat_clone_shell) matByName.mat_clone_shell.color.set(p.shell);
        if (matByName.mat_clone_frame) matByName.mat_clone_frame.color.set(p.frame);
        if (matByName.mat_clone_steel) matByName.mat_clone_steel.color.set(p.steel);
        if (matByName.mat_clone_rotor) matByName.mat_clone_rotor.color.set(p.steel);
        if (matByName.mat_clone_specimen) matByName.mat_clone_specimen.color.set(p.specimen);
        if (matByName.mat_clone_fluid) {
            matByName.mat_clone_fluid.color.set(p.fluid);
            setDayEmissive(matByName.mat_clone_fluid, g, 0.10);
            setNightEmissive(matByName.mat_clone_fluid, g, 0.34);
        }
        if (matByName.mat_clone_glow) {
            matByName.mat_clone_glow.color.set(g);
            setDayEmissive(matByName.mat_clone_glow, g, 0.36);
            setNightEmissive(matByName.mat_clone_glow, g, 1.55);
        }
    });

    // 1. Heavy Pedestal Plinth & Stabilizer Outriggers
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.08 * S],
        [L.rBase * 0.92, 0.14 * S],
        [L.rBase * 0.88, L.baseH],
        [0, L.baseH]
    ], radialHi));
    const plinthMesh = markNamedPart(makeMesh('clone_base_plinth', plinthGeo, matBase));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.30 * S, 0.024 * S, 2, smoothVal));
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const foot = makeMesh(`clone_stabilizer_foot_${i + 1}`, footGeo, matFrame);
        foot.position.set(Math.sin(ang) * (L.rBase * 0.86), 0.06 * S, Math.cos(ang) * (L.rBase * 0.86));
        foot.rotation.y = ang;
        animGroup.add(foot);

        const bolt = makeMesh(`clone_foot_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.sin(ang) * (L.rBase * 0.94), 0.115 * S, Math.cos(ang) * (L.rBase * 0.94));
        animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Lower Containment Collar, Front Service Bay & Side Pipe Ports
    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [L.rCollar * 1.04, L.baseH - 0.02 * S],
        [L.rCollar * 1.04, L.baseH + 0.06 * S],
        [L.rCollar, L.baseH + 0.10 * S],
        [L.rCollar * 0.96, L.tankBotY + 0.02 * S],
        [L.rTank * 1.05, L.tankBotY + 0.04 * S],
        [0, L.tankBotY + 0.04 * S]
    ], radialHi));
    const lowerCollar = markNamedPart(makeMesh('clone_lower_collar', lowerCollarGeo, matShell));
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const frontBayGeo = makeRecessedPanel(0.34 * S, 0.16 * S, 0.12 * S, 0.032 * S, 0.038 * S, 0.012 * S, { face: '+z' });
    const frontBay = markNamedPart(makeMesh('clone_front_service_bay', frontBayGeo, matFrame));
    frontBay.position.set(0, L.baseH + L.collarH * 0.50, L.rCollar * 0.96);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const matStencil = makeCanvasDecal('mat_clone_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F5B82E';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + 20, h);
            ctx2d.lineTo(sx + 20 + h * 0.35, h * 0.72);
            ctx2d.lineTo(sx + h * 0.35, h * 0.72);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BIO-UNIT 04', w * 0.5, h * 0.48, w * 0.86);
    }, { width: 512, height: 256, transparent: false, roughness: 0.45 });
    mountSurfaceDecal('clone_front_stencil', frontBay, matStencil, [0.25 * S, 0.095 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const portFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.04 * S],
        [0.092 * S, 0.04 * S],
        [0.092 * S, 0.16 * S],
        [0.118 * S, 0.16 * S],
        [0.118 * S, 0.195 * S],
        [0.072 * S, 0.195 * S],
        [0, 0.195 * S]
    ], radialMed);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`clone_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matSteel));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rCollar * 0.86), L.portY, 0);
        animGroup.add(portMesh);
    }
    portFlangeGeo.dispose();

    // 3. Stasis Glass Tank & Inner Nutrient Core Column
    const tankGeo = makeLatheProfile([
        [0, L.tankBotY - 0.02 * S],
        [L.rTank, L.tankBotY - 0.02 * S],
        [L.rTank, L.tankTopY + 0.02 * S],
        [0, L.tankTopY + 0.02 * S]
    ], radialHi);
    const tankMesh = markNamedPart(makeMesh('clone_glass_chamber', tankGeo, matGlass, false));
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const fluidGeo = makeLatheProfile([
        [0, L.tankBotY + 0.02 * S],
        [L.rFluid * 0.90, L.tankBotY + 0.02 * S],
        [L.rFluid * 0.92, L.tankMidY],
        [L.rFluid * 0.88, L.tankTopY - 0.03 * S],
        [0, L.tankTopY - 0.03 * S]
    ], radialMed);
    const fluidMesh = markNamedPart(makeMesh('clone_nutrient_column', fluidGeo, matFluid, false));
    animGroup.add(fluidMesh);
    fluidGeo.dispose();

    // 4. Central Rotating Bio-Core & DNA Helix (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tankBotY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.12 * S, -0.02 * S],
        [0.095 * S, 0.06 * S],
        [0.036 * S, 0.12 * S],
        [0.036 * S, L.tankH - 0.12 * S],
        [0.095 * S, L.tankH - 0.06 * S],
        [0.12 * S, L.tankH + 0.02 * S],
        [0, L.tankH + 0.02 * S]
    ], radialLo);
    corePivot.add(markNamedPart(makeMesh('clone_core_spindle', spindleGeo, matRotor)));
    spindleGeo.dispose();

    const helixSteps = 18;
    for (let strand = 0; strand < 2; strand++) {
        const pts = [];
        for (let k = 0; k <= helixSteps; k++) {
            const u = k / helixSteps;
            const ang = strand * Math.PI + u * Math.PI * 3.0;
            const rad = L.rHelix * (0.85 + 0.15 * Math.sin(u * Math.PI));
            pts.push([Math.cos(ang) * rad, 0.08 * S + u * (L.tankH - 0.16 * S), Math.sin(ang) * rad]);
        }
        const strandGeo = makeTaperedTube(pts, 0.016 * S, lodSeg(24, 14), 6, { capEnds: true });
        corePivot.add(makeMesh(`clone_dna_strand_${strand + 1}`, strandGeo, matGlow, false));
        strandGeo.dispose();
    }

    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 1) / (rungCount + 1);
        const ang = u * Math.PI * 3.0;
        const yPos = 0.08 * S + u * (L.tankH - 0.16 * S);
        const rad = L.rHelix * (0.85 + 0.15 * Math.sin(u * Math.PI));
        const rungGeo = makeTaperedTube([
            [Math.cos(ang) * rad, yPos, Math.sin(ang) * rad],
            [-Math.cos(ang) * rad, yPos, -Math.sin(ang) * rad]
        ], 0.010 * S, 4, 6, { capEnds: true });
        corePivot.add(makeMesh(`clone_dna_rung_${r + 1}`, rungGeo, matRotor, false));
        rungGeo.dispose();
    }

    // Suspended Stylized Clone Specimen anchored via bio-umbilical tubes to core spindle
    const specY = L.tankH * 0.52;
    const specTorsoGeo = makeSmoothBlob(0.085 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.72, seed: 11 });
    const specTorso = markNamedPart(makeMesh('clone_specimen_torso', specTorsoGeo, matSpecimen, false));
    specTorso.position.set(0, specY, 0.02 * S);
    corePivot.add(specTorso);
    specTorsoGeo.dispose();

    const specHeadGeo = makeSmoothBlob(0.072 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 0.92, scaleY: 1.06, scaleZ: 0.96, seed: 23 });
    const specHead = makeMesh('clone_specimen_head', specHeadGeo, matSpecimen, false);
    specHead.position.set(0, specY + 0.155 * S, 0.03 * S);
    corePivot.add(specHead);
    specHeadGeo.dispose();

    const tetherGeo = makeTaperedTube([
        [0, specY + 0.16 * S, 0.01 * S],
        [0, specY + 0.24 * S, -0.02 * S],
        [0, L.tankH - 0.06 * S, 0]
    ], [0.014 * S, 0.012 * S, 0.016 * S], 10, 6, { capEnds: true });
    corePivot.add(makeMesh('clone_specimen_umbilical', tetherGeo, matFrame, false));
    tetherGeo.dispose();

    // 5. Outer Containment Ribs (Parametric strutCount: 2, 3, or 4)
    const strutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.tankH + 0.12 * S, 0.078 * S, 0.014 * S, 2, smoothVal));
    const clampGeo = makeRoundedBox(0.095 * S, 0.065 * S, 0.11 * S, 0.014 * S, 1, 2.5);
    for (let i = 0; i < L.strutCount; i++) {
        const ang = (Math.PI / L.strutCount) + i * ((Math.PI * 2) / L.strutCount);
        const sx = Math.sin(ang) * L.rStrutRing;
        const sz = Math.cos(ang) * L.rStrutRing;
        const strut = makeMesh(`clone_containment_strut_${i + 1}`, strutGeo, matFrame);
        strut.position.set(sx, L.tankMidY, sz);
        strut.rotation.y = ang;
        animGroup.add(strut);

        for (const cy of [L.tankBotY + 0.06 * S, L.tankTopY - 0.06 * S]) {
            const clampMesh = makeMesh(`clone_strut_clamp_${i + 1}_${cy > L.tankMidY ? 't' : 'b'}`, clampGeo, matSteel);
            clampMesh.position.set(sx * 0.94, cy, sz * 0.94);
            clampMesh.rotation.y = ang;
            animGroup.add(clampMesh);
        }
    }
    strutGeo.dispose();
    clampGeo.dispose();

    // 6. Upper Crown Manifold, Cooling Louvers & Status Beacon
    const upperCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tankTopY - 0.03 * S],
        [L.rTank * 1.08, L.tankTopY - 0.03 * S],
        [L.rCollar * 1.02, L.tankTopY + 0.02 * S],
        [L.rCollar * 1.02, L.tankTopY + 0.10 * S],
        [L.rCollar * 0.86, L.tankTopY + 0.18 * S],
        [L.rCollar * 0.56, L.crownTopY],
        [0, L.crownTopY]
    ], radialHi));
    const upperCrown = markNamedPart(makeMesh('clone_upper_crown', upperCrownGeo, matShell));
    animGroup.add(upperCrown);
    upperCrownGeo.dispose();

    const capDomeGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.22 * S, 0.055 * S],
        [0.14 * S, 0.085 * S],
        [0, 0.085 * S]
    ], radialMed);
    const capDome = markNamedPart(makeMesh('clone_crown_cap', capDomeGeo, matFrame));
    capDome.position.set(0, L.crownTopY - 0.015 * S, 0);
    animGroup.add(capDome);
    capDomeGeo.dispose();

    // Top circular pressure gauge decal (clipCircle: true + shape: 'circle')
    const matTopGauge = makeCanvasDecal('mat_clone_top_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.8, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });
    mountSurfaceDecal('clone_top_pressure_dial', capDome, matTopGauge, [0.22 * S, 0.22 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Asymmetric Top Status Beacon Mast (strictly outside rotor_pivot sweep radius)
    const beaconX = -0.32 * S;
    const beaconZ = 0.22 * S;
    const beaconMastGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.044 * S, 0.06 * S], [0.032 * S, 0.14 * S], [0, 0.14 * S]], radialLo);
    const beaconMast = makeMesh('clone_beacon_mast', beaconMastGeo, matFrame);
    beaconMast.position.set(beaconX, L.tankTopY + 0.15 * S, beaconZ);
    animGroup.add(beaconMast);
    beaconMastGeo.dispose();

    const beaconLampGeo = new THREE.SphereGeometry(0.052 * S, 12, 10);
    const beaconLamp = markNamedPart(makeMesh('clone_status_beacon', beaconLampGeo, matGlow, false));
    beaconLamp.position.set(beaconX, L.tankTopY + 0.31 * S, beaconZ);
    animGroup.add(beaconLamp);
    beaconLampGeo.dispose();

    // 7. Rotating Centrifuge Scanner Ring (rotor_pivot, centered strictly at [0, y, 0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.tankTopY + 0.055 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rRotor + 0.055 * S, L.rRotor, 0.44),
        0.045 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('clone_centrifuge_gear_ring', cogGeo, matRotor)));
    cogGeo.dispose();

    const emitterGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    const emitterLensGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (let e = 0; e < 3; e++) {
        const ang = e * ((Math.PI * 2) / 3);
        const rx = Math.sin(ang) * (L.rRotor + 0.025 * S);
        const rz = Math.cos(ang) * (L.rRotor + 0.025 * S);
        const pod = makeMesh(`clone_rotor_emitter_${e + 1}`, emitterGeo, matFrame);
        pod.position.set(rx, 0.03 * S, rz);
        pod.rotation.y = ang;
        rotorPivot.add(pod);

        const lens = makeMesh(`clone_rotor_lens_${e + 1}`, emitterLensGeo, matGlow, false);
        lens.position.set(Math.sin(ang) * (L.rRotor + 0.062 * S), 0.03 * S, Math.cos(ang) * (L.rRotor + 0.062 * S));
        rotorPivot.add(lens);
    }
    emitterGeo.dispose();
    emitterLensGeo.dispose();

    // 8. Rear Bio-Filtration Pack, Twin Nutrient Canisters & Radiator Grille (Back-3/4 Polish)
    const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.56 * S, 0.24 * S, 0.032 * S, 2, smoothVal));
    const rearPack = markNamedPart(makeMesh('clone_rear_filter_housing', rearPackGeo, matFrame));
    rearPack.position.set(0, L.baseH + 0.34 * S, -(L.rCollar + 0.04 * S));
    animGroup.add(rearPack);
    rearPackGeo.dispose();

    const finGeo = makeRoundedBox(0.38 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`clone_rear_radiator_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, L.baseH + 0.18 * S + f * 0.105 * S, -(L.rCollar + 0.16 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCanister, 0],
        [L.rCanister, 0.44 * S],
        [L.rCanister * 0.84, 0.50 * S],
        [L.rCanister * 0.46, 0.54 * S],
        [0, 0.54 * S]
    ], radialMed));
    for (const sgn of [-1, 1]) {
        const cx = sgn * 0.24 * S;
        const cz = -(L.rCollar + 0.08 * S);
        const can = makeMesh(`clone_nutrient_canister_${sgn > 0 ? 'l' : 'r'}`, canGeo, matShell);
        can.position.set(cx, L.baseH + 0.48 * S, cz);
        animGroup.add(can);

        const hoseGeo = makeTaperedTube([
            [cx, L.baseH + 1.00 * S, cz],
            [cx * 0.85, L.tankTopY + 0.04 * S, cz * 0.92],
            [cx * 0.60, L.tankTopY + 0.10 * S, -(L.rCollar * 0.72)]
        ], 0.028 * S, 12, 8, { capEnds: true });
        animGroup.add(makeMesh(`clone_rear_hose_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matBase));
        hoseGeo.dispose();
    }
    canGeo.dispose();

    // 9. Optional Asymmetric Side Diagnostics Control Console (Structure Knob)
    let consoleGroup = null;
    if (L.hasControlConsole) {
        consoleGroup = makeGroup('clone_console_assembly');
        const pedBaseGeo = makeRoundedBox(0.32 * S, 0.10 * S, 0.28 * S, 0.02 * S, 2, smoothVal);
        const pedBase = makeMesh('clone_console_base', pedBaseGeo, matBase);
        pedBase.position.set(L.consoleX, 0.05 * S, L.consoleZ);
        pedBase.rotation.y = -0.45;
        consoleGroup.add(pedBase);
        pedBaseGeo.dispose();

        const pedColumnGeo = makeRoundedBox(0.16 * S, 0.82 * S, 0.16 * S, 0.022 * S, 2, smoothVal);
        const pedColumn = makeMesh('clone_console_column', pedColumnGeo, matFrame);
        pedColumn.position.set(L.consoleX, 0.48 * S, L.consoleZ);
        pedColumn.rotation.y = -0.45;
        consoleGroup.add(pedColumn);
        pedColumnGeo.dispose();

        const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.16 * S, 0.024 * S, 2, smoothVal));
        const headMesh = markNamedPart(makeMesh('clone_console_head', headGeo, matShell));
        headMesh.position.set(L.consoleX, 0.94 * S, L.consoleZ + 0.02 * S);
        headMesh.rotation.set(-0.42, -0.45, 0);
        consoleGroup.add(headMesh);
        headGeo.dispose();

        const matScreen = makeCanvasDecal('mat_clone_console_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B131E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            for (let x = 24; x < w - 24; x += 8) {
                const y = h * 0.46 + Math.sin(x * 0.05) * 34;
                if (x === 24) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
            }
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF9E2C';
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            for (let x = 24; x < w - 24; x += 8) {
                const y = h * 0.46 - Math.sin(x * 0.05) * 34;
                if (x === 24) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('SYNC 99.4%  STASIS OK', 26, h * 0.84, w - 52);
        }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });

        mountSurfaceDecal('clone_console_screen_decal', headMesh, matScreen, [0.34 * S, 0.19 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: consoleGroup
        });

        const cableGeo = makeTaperedTube([
            [L.rBase * 0.72, 0.10 * S, 0.22 * S],
            [L.consoleX * 0.82, 0.06 * S, L.consoleZ * 0.78],
            [L.consoleX, 0.12 * S, L.consoleZ]
        ], 0.032 * S, 10, 8, { capEnds: true });
        consoleGroup.add(makeMesh('clone_console_conduit', cableGeo, matBase));
        cableGeo.dispose();

        animGroup.add(consoleGroup);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', animGroup, [0, L.crownTopY + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, lowerCollar, tankMesh, upperCrown, rearPack], {
        name: 'col_cloning_chamber_main', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    if (consoleGroup) {
        addAutoCollider(consoleGroup, {
            name: 'col_cloning_console', type: 'box', parentNode: animGroup, layer: 'mechanism'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}