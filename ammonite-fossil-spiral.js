// Asset: ammonite_fossil_spiral | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted Jurassic ammonite spiral fossil specimen with radial costae ribs, mineralized aperture core, and museum display plinth.

export const meta = {
    id: 'ammonite_fossil_spiral',
    name: 'Ammonite Fossil Spiral',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'museum_specimen', 'orbital_icon'],
    sceneTags: ['fossil', 'ammonite', 'spiral', 'paleontology', 'science', 'museum', 'geology', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_calcite', options: ['amber_calcite', 'pyrite_gold', 'opal_iridescent'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spiralTurns: { type: 'number', group: 'proportion', default: 2.5, min: 2.0, max: 3.0, step: 0.25 },
        hasMatrixRock: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amber Calcite Specimen',
            values: { colorway: 'amber_calcite', accentColor: '', spiralTurns: 2.5, hasMatrixRock: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pyrite Shell',
            values: { colorway: 'pyrite_gold', accentColor: '', spiralTurns: 2.0, hasMatrixRock: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Opal Ammonite',
            values: { colorway: 'opal_iridescent', accentColor: '', spiralTurns: 3.0, hasMatrixRock: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'UV Fluorescent Mineral',
            values: { colorway: 'opal_iridescent', accentColor: '#00E5FF', spiralTurns: 2.5, hasMatrixRock: true, hasOrbitRing: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Caliper Brass Display',
            values: { colorway: 'pyrite_gold', accentColor: '#FF9E2C', spiralTurns: 2.75, hasMatrixRock: false, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['trilobite_fossil_slab', 'amber_mosquito_specimen', 'quartz_geode_cutaway', 'nautilus_chamber_section'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_calcite', 'pyrite_gold', 'opal_iridescent'], 'amber_calcite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spiralTurns = clamp(options.spiralTurns, 2.0, 3.0, 2.5);
    const hasMatrixRock = options.hasMatrixRock !== undefined ? Boolean(options.hasMatrixRock) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spiralTurns, hasMatrixRock, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        amber_calcite: {
            shell: '#C89252', suture: '#8F5A2B', brass: '#D4A24C',
            plinth: '#3B2B20', matrix: '#7F786D', cavity: '#3A281C', glow: '#FF9E2C'
        },
        pyrite_gold: {
            shell: '#9C8B68', suture: '#D4AF5A', brass: '#B8964A',
            plinth: '#262B34', matrix: '#636A73', cavity: '#2A2F36', glow: '#FFD166'
        },
        opal_iridescent: {
            shell: '#5E8C9A', suture: '#3B6678', brass: '#B8C4D0',
            plinth: '#202630', matrix: '#6D7682', cavity: '#1E2A36', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_calcite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        rimH: 0.032 * S,
        spiralCenterY: 0.15 * S + 0.48 * S,
        rSpiralMax: (0.215 + (spiralTurns - 2.0) * 0.024) * S,
        spiralGrowthB: 0.168,
        rOuterBound: (0.325 + (spiralTurns - 2.0) * 0.032) * S,
        rOrbitRing: (0.43 + (spiralTurns - 2.0) * 0.03) * S
    });

    const matShell = makeMat('mat_fossil_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.08,
        hdrClearcoat: 0.52, hdrClearcoatRoughness: 0.24, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matSuture = makeMat('mat_fossil_suture', 'secondary_trim', {
        color: pal.suture, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.86, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_museum_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_museum_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.78, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matMatrix = makeMat('mat_matrix_stone', 'stone_mineral', {
        color: pal.matrix, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matCavity = makeMat('mat_aperture_cavity', 'stone_mineral', {
        color: pal.cavity, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matGlow = makeMat('mat_mineral_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_calcite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fossil_shell) matByName.mat_fossil_shell.color.set(p.shell);
        if (matByName.mat_fossil_suture) matByName.mat_fossil_suture.color.set(p.suture);
        if (matByName.mat_museum_brass) matByName.mat_museum_brass.color.set(p.brass);
        if (matByName.mat_museum_plinth) matByName.mat_museum_plinth.color.set(p.plinth);
        if (matByName.mat_matrix_stone) matByName.mat_matrix_stone.color.set(p.matrix);
        if (matByName.mat_aperture_cavity) matByName.mat_aperture_cavity.color.set(p.cavity);
        if (matByName.mat_mineral_glow) {
            matByName.mat_mineral_glow.color.set(g);
            setDayEmissive(matByName.mat_mineral_glow, g, 0.28);
            setNightEmissive(matByName.mat_mineral_glow, g, 1.48);
        }
        if (matByName.mat_specimen_plaque) {
            setDayEmissive(matByName.mat_specimen_plaque, g, 0.18);
            setNightEmissive(matByName.mat_specimen_plaque, g, 1.15);
        }
    });

    // 1. Museum Display Plinth, Corner Feet & Spec Plaque
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
    animGroup.add(plinth);

    const plinthRim = makeMesh(
        'showcase_plinth_rim',
        makeRoundedBox(L.plinthW * 0.88, L.rimH, L.plinthD * 0.86, 0.012 * S, 2, roleProfile.smoothness),
        matBrass
    );
    plinthRim.position.set(0, L.plinthH + 0.016 * S + L.rimH * 0.35, 0);
    animGroup.add(plinthRim);

    const footGeo = makeRoundedBox(0.10 * S, 0.028 * S, 0.10 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.095 * S, 0.042 * S, 0.010 * S, 2, 2.5),
        matBrass
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_specimen_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.beginPath();
        for (let i = 0; i <= 42; i++) {
            const a = i * 0.32;
            const r = 4 + i * 0.82;
            const px = 66 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F7F3EA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('AMMONITE', 132, 68, 350);
        ctx2d.fillStyle = '#C7B89E';
        ctx2d.font = '22px sans-serif';
        ctx2d.fillText('JURASSIC · 180 MYA', 132, 114, 350);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = makeMesh(
        'showcase_rear_recess',
        makeRecessedPanel(0.32 * S, 0.082 * S, 0.032 * S, 0.018 * S, 0.014 * S, 0.005 * S),
        matBrass
    );
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, L.plinthH * 0.5 + 0.016 * S, -L.plinthD * 0.5 + 0.004 * S);
    animGroup.add(rearPlate);

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const rivet = makeMesh(`showcase_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSuture);
        rivet.position.set(sx * 0.13 * S, L.plinthH * 0.5 + 0.016 * S, -L.plinthD * 0.5 - 0.010 * S);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 2. Brass Pedestal Stem & Caliper Cradle Arms
    const stemTopY = L.spiralCenterY - L.rSpiralMax * 0.92;
    const stemBotY = L.plinthH + 0.012 * S;
    const stemH = Math.max(0.10 * S, stemTopY - stemBotY);
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.082 * S, 0],
        [0.076 * S, stemH * 0.14],
        [0.042 * S, stemH * 0.28],
        [0.032 * S, stemH * 0.68],
        [0.056 * S, stemH * 0.86],
        [0.064 * S, stemH],
        [0, stemH]
    ], lodSeg(18, 12));
    const stemMesh = markNamedPart(makeMesh('showcase_brass_stem', stemGeo, matBrass));
    stemMesh.position.set(0, stemBotY, 0);
    animGroup.add(stemMesh);

    const knobGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const armPts = [
            [sx * 0.03 * S, stemTopY - 0.015 * S, 0],
            [sx * (L.rSpiralMax * 0.72), L.spiralCenterY - L.rSpiralMax * 0.92, 0],
            [sx * (L.rSpiralMax * 1.12), L.spiralCenterY - L.rSpiralMax * 0.42, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.011 * S], lodSeg(14, 10), 8, {
            profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1]
        });
        animGroup.add(makeMesh(`showcase_caliper_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matBrass));
        const knob = makeMesh(`showcase_caliper_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
        knob.position.set(sx * (L.rSpiralMax * 1.10), L.spiralCenterY - L.rSpiralMax * 0.40, 0);
        animGroup.add(knob);
    }
    knobGeo.dispose();

    // 3. Hero Logarithmic Ammonite Spiral Shell
    const thetaMax = spiralTurns * Math.PI * 2;
    const phiOffset = -Math.PI * 0.18;
    const sampleCount = lodSeg(68, 44);
    const spiralPts = [];
    const spiralRadii = [];

    const evalSpiral = (theta) => {
        const rCenter = L.rSpiralMax * Math.exp(L.spiralGrowthB * (theta - thetaMax));
        const phi = theta - thetaMax + phiOffset;
        const x = Math.cos(phi) * rCenter;
        const y = L.spiralCenterY + Math.sin(phi) * rCenter;
        const rTube = Math.max(0.020 * S, rCenter * 0.44);
        const dx = (L.spiralGrowthB * Math.cos(phi) - Math.sin(phi));
        const dy = (L.spiralGrowthB * Math.sin(phi) + Math.cos(phi));
        const invLen = 1 / Math.hypot(dx, dy);
        return { x, y, rCenter, rTube, phi, tx: dx * invLen, ty: dy * invLen };
    };

    for (let i = 0; i <= sampleCount; i++) {
        const theta = (i / sampleCount) * thetaMax;
        const s = evalSpiral(theta);
        spiralPts.push([s.x, s.y, 0]);
        spiralRadii.push(s.rTube);
    }

    const shellGeo = makeTaperedTube(spiralPts, spiralRadii, lodSeg(72, 44), lodSeg(16, 12), {
        profile: 'round', aspect: 0.88, normalHint: [0, 0, 1], capEnds: true
    });
    const shellMesh = markNamedPart(makeMesh('ammonite_spiral_shell', shellGeo, matShell));
    animGroup.add(shellMesh);

    // Sculpted Radial Costae (Ribs) wrapping the outer 1.35 turns
    const ribCount = 18;
    const thetaRibStart = Math.max(0.4, thetaMax - 2.65 * Math.PI);
    const thetaRibEnd = thetaMax - 0.16;
    for (let i = 0; i < ribCount; i++) {
        const u = i / (ribCount - 1);
        const theta = thetaRibStart + u * (thetaRibEnd - thetaRibStart);
        const s = evalSpiral(theta);
        const ribGeo = new THREE.TorusGeometry(s.rTube * 0.96, s.rTube * 0.135, 6, lodSeg(14, 10));
        const ribMesh = makeMesh(`ammonite_costae_rib_${i}`, ribGeo, i % 3 === 0 ? matSuture : matShell);
        ribMesh.position.set(s.x, s.y, 0);
        ribMesh.rotation.set(0, Math.PI * 0.5, Math.atan2(s.ty, s.tx));
        ribMesh.scale.set(0.88, 1.04, 1.0);
        animGroup.add(ribMesh);
        ribGeo.dispose();
    }

    // Outer Ventral Keel Ridge (metallic mineralized seam catching 3/4 and top-down light)
    const keelPts = [];
    const keelRadii = [];
    const keelSamples = lodSeg(30, 20);
    const thetaKeelStart = Math.max(0.5, thetaMax - 2.2 * Math.PI);
    for (let i = 0; i <= keelSamples; i++) {
        const u = i / keelSamples;
        const theta = thetaKeelStart + u * (thetaMax - 0.06 - thetaKeelStart);
        const s = evalSpiral(theta);
        const rKeel = s.rCenter + s.rTube * 0.95;
        keelPts.push([Math.cos(s.phi) * rKeel, L.spiralCenterY + Math.sin(s.phi) * rKeel, 0]);
        keelRadii.push(s.rTube * 0.14);
    }
    const keelGeo = makeTaperedTube(keelPts, keelRadii, lodSeg(32, 20), 8, {
        profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, 1]
    });
    animGroup.add(makeMesh('ammonite_ventral_keel', keelGeo, matSuture));

    // Umbilicus Center Bosses (front +Z and back -Z so both views read crisply)
    const bossGeo = new THREE.SphereGeometry(0.044 * S, 12, 10);
    for (const sz of [-1, 1]) {
        const boss = makeMesh(`ammonite_umbilicus_${sz > 0 ? 'front' : 'back'}`, bossGeo, matSuture);
        boss.position.set(0, L.spiralCenterY, sz * 0.022 * S);
        boss.scale.set(1.0, 1.0, 0.55);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    // Flared Aperture Peristome Lip, Dark Chamber Cavity & Rotating Mineralized Core
    const mouth = evalSpiral(thetaMax);
    const mouthAng = Math.atan2(mouth.ty, mouth.tx);

    const lipGeo = new THREE.TorusGeometry(mouth.rTube * 0.96, mouth.rTube * 0.19, 8, lodSeg(18, 12));
    const lipMesh = markNamedPart(makeMesh('ammonite_aperture_lip', lipGeo, matSuture));
    lipMesh.position.set(mouth.x, mouth.y, 0);
    lipMesh.rotation.set(0, Math.PI * 0.5, mouthAng);
    lipMesh.scale.set(0.88, 1.04, 1.0);
    animGroup.add(lipMesh);
    lipGeo.dispose();

    const cavityGeo = new THREE.SphereGeometry(mouth.rTube * 0.86, 12, 10);
    const cavityMesh = makeMesh('ammonite_aperture_cavity', cavityGeo, matCavity);
    cavityMesh.position.set(mouth.x - mouth.tx * mouth.rTube * 0.12, mouth.y - mouth.ty * mouth.rTube * 0.12, 0);
    cavityMesh.scale.set(0.85, 0.85, 0.78);
    animGroup.add(cavityMesh);
    cavityGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        animGroup,
        [mouth.x + mouth.tx * mouth.rTube * 0.24, mouth.y + mouth.ty * mouth.rTube * 0.24, 0],
        {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.75 }
        }
    ));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(mouth.rTube * 0.44, 0)));
    corePivot.add(makeMesh('ammonite_calcite_core', coreGemGeo, matGlow, false));

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(mouth.rTube * 0.16, mouth.rTube * 0.48, 5)));
    for (const sx of [-1, 1]) {
        const shard = makeMesh(`ammonite_core_shard_${sx > 0 ? 'l' : 'r'}`, shardGeo, matGlow, false);
        shard.position.set(sx * mouth.rTube * 0.24, -mouth.rTube * 0.06, sx * mouth.rTube * 0.12);
        shard.rotation.set(sx * 0.28, 0, -sx * 0.48);
        corePivot.add(shard);
    }
    shardGeo.dispose();

    // 4. Optional Sedimentary Matrix Rock Bed & Calcite Crystal Cluster
    if (hasMatrixRock) {
        const matrixY = L.plinthH + 0.016 * S + L.rimH * 0.45 + 0.065 * S;
        const mainMatrixGeo = makeSmoothBlob(0.18 * S, {
            wSeg: 14, hSeg: 10, amp: 0.16, freq: 2.3, scaleX: 1.55, scaleY: 0.56, scaleZ: 1.15, seed: 41
        });
        const mainMatrix = markNamedPart(makeMesh('ammonite_matrix_rock', mainMatrixGeo, matMatrix));
        mainMatrix.position.set(-0.04 * S, matrixY, 0);
        animGroup.add(mainMatrix);

        const outcrops = [
            { pos: [-0.22 * S, matrixY - 0.020 * S, 0.07 * S], r: 0.082 * S, s: [1.15, 0.68, 0.92], rot: [0.12, 0.45, 0.18] },
            { pos: [0.19 * S, matrixY - 0.026 * S, -0.06 * S], r: 0.074 * S, s: [1.10, 0.62, 0.88], rot: [-0.10, -0.55, -0.14] },
            { pos: [-0.11 * S, matrixY - 0.018 * S, -0.11 * S], r: 0.078 * S, s: [1.05, 0.72, 0.95], rot: [0.08, 1.10, -0.09] }
        ];
        outcrops.forEach((cfg, idx) => {
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(cfg.r, 0)));
            const rock = makeMesh(`ammonite_matrix_outcrop_${idx}`, rockGeo, matMatrix);
            rock.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
            rock.scale.set(cfg.s[0], cfg.s[1], cfg.s[2]);
            rock.rotation.set(cfg.rot[0] + (rand() - 0.5) * 0.08, cfg.rot[1], cfg.rot[2]);
            animGroup.add(rock);
        });

        const crystals = [
            { pos: [-0.24 * S, matrixY + 0.025 * S, 0.08 * S], r: 0.022 * S, h: 0.085 * S, rot: [0.18, 0.3, 0.42] },
            { pos: [-0.20 * S, matrixY + 0.028 * S, 0.11 * S], r: 0.016 * S, h: 0.062 * S, rot: [0.35, -0.2, 0.24] },
            { pos: [0.21 * S, matrixY + 0.018 * S, -0.07 * S], r: 0.019 * S, h: 0.072 * S, rot: [-0.24, 0.4, -0.36] },
            { pos: [-0.14 * S, matrixY + 0.024 * S, -0.12 * S], r: 0.018 * S, h: 0.068 * S, rot: [-0.30, -0.5, 0.22] }
        ];
        crystals.forEach((c, idx) => {
            const cryGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(c.r, c.h, 6)));
            const cry = makeMesh(`ammonite_matrix_crystal_${idx}`, cryGeo, matGlow, false);
            cry.position.set(c.pos[0], c.pos[1], c.pos[2]);
            cry.rotation.set(c.rot[0], c.rot[1], c.rot[2]);
            animGroup.add(cry);
        });
    }

    // 5. Optional Brass Measurement Caliper Orbit Ring
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.spiralCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringHost = new THREE.Group();
        ringHost.name = 'orbit_ring_tilt';
        ringHost.rotation.set(0.32, 0, -0.22);
        ringPivot.add(ringHost);

        const orbitGeo = new THREE.TorusGeometry(L.rOrbitRing, 0.013 * S, 8, lodSeg(32, 20));
        ringHost.add(makeMesh('showcase_orbit_ring', orbitGeo, matBrass));
        orbitGeo.dispose();

        const tickGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const tick = makeMesh(`showcase_orbit_tick_${i}`, tickGeo, matSuture);
            tick.position.set(Math.cos(ang) * L.rOrbitRing, Math.sin(ang) * L.rOrbitRing, 0);
            tick.rotation.z = ang + Math.PI * 0.5;
            ringHost.add(tick);
        }
        tickGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const node = makeMesh(`showcase_orbit_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            node.position.set(sx * L.rOrbitRing, 0, 0);
            ringHost.add(node);
        }
        nodeGeo.dispose();
    }

    // 6. Standard Showcase Socket & Analytical Physics Collider
    addSocket('label_anchor', animGroup, [0, L.spiralCenterY + L.rOuterBound + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_ammonite_showcase',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}