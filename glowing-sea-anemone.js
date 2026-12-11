// Asset: glowing_sea_anemone | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'glowing_sea_anemone',
    name: 'Glowing Sea Anemone',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_glow', 'reef_scatter', 'equippable_sockets'],
    sceneTags: ['underwater', 'anemone', 'coral', 'reef', 'bioluminescent', 'glowing', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_cyan', options: ['coral_cyan', 'abyssal_gold', 'violet_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crownSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        tentacleRings: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasReefCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coral Cyan Reef',
            values: { colorway: 'coral_cyan', accentColor: '', crownSpread: 1.0, tentacleRings: 3, hasReefCluster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Reef Polyp',
            values: { colorway: 'coral_cyan', accentColor: '', crownSpread: 0.85, tentacleRings: 2, hasReefCluster: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Giant Abyssal Bloom',
            values: { colorway: 'abyssal_gold', accentColor: '', crownSpread: 1.2, tentacleRings: 3, hasReefCluster: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Bioluminescence',
            values: { colorway: 'violet_magenta', accentColor: '#00F0FF', crownSpread: 1.05, tentacleRings: 3, hasReefCluster: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Crown Colony',
            values: { colorway: 'abyssal_gold', accentColor: '#FF9E2C', crownSpread: 1.15, tentacleRings: 2, hasReefCluster: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['bioluminescent_jellyfish', 'brain_coral_cluster', 'sunken_reef_arch', 'clownfish_companion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_cyan', 'abyssal_gold', 'violet_magenta'], 'coral_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crownSpread = clamp(options.crownSpread, 0.85, 1.25, 1.0);
    const tentacleRings = clampInt(options.tentacleRings, 2, 3, 3);
    const hasReefCluster = options.hasReefCluster !== undefined ? Boolean(options.hasReefCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, crownSpread, tentacleRings, hasReefCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coral_cyan: {
            rock: '#5B6876', moss: '#3B7E6D', column: '#D84A7A', tentacle: '#F27EA0',
            coral: '#E5945A', shell: '#E8DFD1', glow: '#00E5FF'
        },
        abyssal_gold: {
            rock: '#4C5A68', moss: '#2E6E64', column: '#2D72B8', tentacle: '#4FA8E8',
            coral: '#D96B52', shell: '#E6D9C5', glow: '#FFAE34'
        },
        violet_magenta: {
            rock: '#52576E', moss: '#3D6C78', column: '#7C4DFF', tentacle: '#B37BFF',
            coral: '#4DC4A6', shell: '#E3DCE8', glow: '#FF3B9A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        crownSpread,
        tentacleRings,
        hasReefCluster,
        rockH: 0.24 * S,
        rRock: 0.44 * S,
        colBaseY: 0.20 * S,
        colH: 0.30 * S,
        rColBase: 0.26 * S,
        rColMid: 0.22 * S,
        rDisc: 0.28 * S * crownSpread,
        discY: 0.50 * S,
        tentLenInner: 0.28 * S,
        tentLenMid: 0.36 * S * crownSpread,
        tentLenOuter: 0.40 * S * crownSpread,
        rTentBase: 0.032 * S,
        rBulb: 0.034 * S
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matMoss = makeMat('mat_reef_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matColumn = makeMat('mat_anemone_column', 'organic_skin', {
        color: pal.column, roughness: 0.44, metalness: 0.04,
        microKind: 'hide_wrinkle', surfaceFinish: 'satin', aoMode: 'warm'
    });
    const matTentacle = makeMat('mat_anemone_tentacle', 'secondary_trim', {
        color: pal.tentacle, roughness: 0.36, metalness: 0.05,
        surfaceFinish: 'satin', aoMode: 'warm'
    });
    const matCoral = makeMat('mat_coral_accent', 'cloth_accent', {
        color: pal.coral, roughness: 0.66, metalness: 0.03,
        microKind: 'stone', aoMode: 'warm'
    });
    const matShell = makeMat('mat_shell_pearl', 'metal_hardware', {
        color: pal.shell, roughness: 0.26, metalness: 0.44, hdrMetalness: 0.72, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_anemone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_moss) matByName.mat_reef_moss.color.set(p.moss);
        if (matByName.mat_anemone_column) matByName.mat_anemone_column.color.set(p.column);
        if (matByName.mat_anemone_tentacle) matByName.mat_anemone_tentacle.color.set(p.tentacle);
        if (matByName.mat_coral_accent) matByName.mat_coral_accent.color.set(p.coral);
        if (matByName.mat_shell_pearl) matByName.mat_shell_pearl.color.set(p.shell);
        if (matByName.mat_anemone_glow) {
            matByName.mat_anemone_glow.color.set(g);
            setDayEmissive(matByName.mat_anemone_glow, g, 0.45);
            setNightEmissive(matByName.mat_anemone_glow, g, 1.65);
        }
    });

    // --- 1. Porous Reef Rock Pedestal (Primary Base) ---
    const rockGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.13 * S, 0], rx: 0.46 * S, ry: 0.14 * S, rz: 0.42 * S },
        { op: 'add', pos: [0.24 * S, 0.11 * S, 0.14 * S], rx: 0.24 * S, ry: 0.11 * S, rz: 0.22 * S },
        { op: 'add', pos: [-0.24 * S, 0.12 * S, -0.16 * S], rx: 0.26 * S, ry: 0.13 * S, rz: 0.24 * S },
        { op: 'add', pos: [-0.12 * S, 0.10 * S, 0.24 * S], rx: 0.20 * S, ry: 0.09 * S, rz: 0.18 * S },
        { op: 'add', pos: [0.16 * S, 0.11 * S, -0.22 * S], rx: 0.21 * S, ry: 0.11 * S, rz: 0.19 * S },
        { op: 'sub', pos: [0.30 * S, 0.14 * S, -0.05 * S], r: 0.08 * S },
        { op: 'sub', pos: [-0.28 * S, 0.14 * S, 0.12 * S], r: 0.075 * S },
        { op: 'sub', pos: [0.02 * S, 0.10 * S, -0.34 * S], r: 0.07 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.10 * S, noiseAmp: 0.024 * S, noiseFreq: 4.5, creaseAO: 0.22 });
    const rockBase = markNamedPart(makeMesh('reef_rock_base', rockGeo, matRock));
    animGroup.add(rockBase);

    const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 5), amp: 0.12, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.15 });
    for (const [mi, mx, my, mz, ry] of [
        [1, -0.26 * S, 0.18 * S, 0.16 * S, 0.4],
        [2, 0.28 * S, 0.17 * S, -0.14 * S, 1.9],
        [3, -0.08 * S, 0.16 * S, -0.28 * S, 2.7]
    ]) {
        const mossPatch = makeMesh(`reef_algae_patch_${mi}`, mossGeo, matMoss);
        mossPatch.position.set(mx, my, mz);
        mossPatch.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
        animGroup.add(mossPatch);
    }
    mossGeo.dispose();

    // --- 2. Swaying Anemone Crown Pivot (Zeroed Rest Pose) ---
    const crownPivot = mountPivotAtLocal('canopy_crown_pivot', animGroup, [0, L.colBaseY, 0], {
        role: 'foliage_sway',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-12, 12] },
        idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
    });

    const colPts = [
        [0, -0.02 * S],
        [L.rColBase * 1.06, 0.0],
        [L.rColBase * 1.02, 0.04 * S],
        [L.rColMid * 0.94, 0.11 * S],
        [L.rColMid * 1.06, 0.18 * S],
        [L.rColMid * 0.98, 0.24 * S],
        [L.rDisc * 0.96, L.colH - 0.01 * S],
        [L.rDisc * 0.86, L.colH + 0.015 * S],
        [L.rDisc * 0.36, L.colH - 0.015 * S],
        [0, L.colH - 0.02 * S]
    ];
    const colMesh = markNamedPart(makeMesh('anemone_column', makeLatheProfile(colPts, lodSeg(22, 14)), matColumn));
    crownPivot.add(colMesh);

    const discPts = [
        [0, -0.01 * S],
        [L.rDisc * 0.90, 0.0],
        [L.rDisc * 0.94, 0.024 * S],
        [L.rDisc * 0.76, 0.036 * S],
        [L.rDisc * 0.24, 0.014 * S],
        [0, 0.010 * S]
    ];
    const oralDisc = markNamedPart(makeMesh('anemone_oral_disc', makeLatheProfile(discPts, lodSeg(20, 12)), matTentacle));
    oralDisc.position.set(0, L.colH - 0.01 * S, 0);
    crownPivot.add(oralDisc);

    // Painted radial bioluminescent oral disc pattern decal
    const oralDecalMat = makeCanvasDecal('mat_oral_disc_pattern', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
        ctx2d.clearRect(0, 0, w, h);
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.1, cx, cy, rMax);
        grad.addColorStop(0, glowHex);
        grad.addColorStop(0.55, pal.tentacle);
        grad.addColorStop(1, pal.column);
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rMax * 0.24, cy + Math.sin(ang) * rMax * 0.24);
            ctx2d.lineTo(cx + Math.cos(ang) * rMax * 0.86, cy + Math.sin(ang) * rMax * 0.86);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.04, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });
    mountSurfaceDecal('anemone_oral_pattern', oralDisc, oralDecalMat, [L.rDisc * 1.42, L.rDisc * 1.42], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: crownPivot
    });

    // Central mouth ring & glowing pharynx core
    const corePivot = mountPivotAtLocal('core_pivot', crownPivot, [0, L.colH + 0.025 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
    });
    const mouthRingPts = [
        [0, -0.01 * S],
        [0.088 * S, 0.0],
        [0.095 * S, 0.028 * S],
        [0.056 * S, 0.036 * S],
        [0.036 * S, 0.012 * S],
        [0, 0.006 * S]
    ];
    const mouthRing = markNamedPart(makeMesh('anemone_mouth_ring', makeLatheProfile(mouthRingPts, lodSeg(16, 10)), matColumn));
    mouthRing.position.set(0, L.colH + 0.005 * S, 0);
    crownPivot.add(mouthRing);

    const mouthCore = markNamedPart(makeMesh('anemone_mouth_core', makeSmoothBlob(0.046 * S, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 5), amp: 0.08, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1 }), matGlow, false));
    corePivot.add(mouthCore);

    // --- 3. Multi-Ring Sculpted Tentacles + Glowing Bubble Tips ---
    const bulbGeo = makeLatheProfile([
        [0, -L.rBulb * 0.75],
        [L.rBulb * 0.62, -L.rBulb * 0.45],
        [L.rBulb * 1.05, 0.0],
        [L.rBulb * 0.88, L.rBulb * 0.65],
        [L.rBulb * 0.42, L.rBulb * 1.02],
        [0, L.rBulb * 1.15]
    ], lodSeg(10, 6));

    const ringSpecs = [
        { tag: 'inner', count: 7, rMount: L.rDisc * 0.40, len: L.tentLenInner, spreadOut: 0.14 * S * crownSpread, archLift: 0.24 * S, rBase: L.rTentBase * 0.92, bulbScale: 0.88, phase: 0.15 },
        { tag: 'mid', count: 11, rMount: L.rDisc * 0.66, len: L.tentLenMid, spreadOut: 0.26 * S * crownSpread, archLift: 0.28 * S, rBase: L.rTentBase * 1.02, bulbScale: 1.0, phase: 0.42 }
    ];
    if (tentacleRings >= 3) {
        ringSpecs.push({
            tag: 'outer', count: 13, rMount: L.rDisc * 0.86, len: L.tentLenOuter, spreadOut: 0.36 * S * crownSpread, archLift: 0.20 * S, rBase: L.rTentBase * 0.94, bulbScale: 0.95, phase: 0.08
        });
    }

    const tubSeg = lodSeg(8, 5);
    const radSeg = lodSeg(7, 5);
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();

    for (const ring of ringSpecs) {
        for (let i = 0; i < ring.count; i++) {
            const ang = (i / ring.count) * Math.PI * 2 + ring.phase + (rand() - 0.5) * 0.16;
            const swayAz = ang + (rand() - 0.5) * 0.24;
            const lenVar = 0.88 + rand() * 0.24;
            const liftVar = 0.86 + rand() * 0.28;
            const c0 = Math.cos(ang), s0 = Math.sin(ang);
            const c1 = Math.cos(swayAz), s1 = Math.sin(swayAz);

            const p0 = [c0 * ring.rMount, L.colH - 0.015 * S, s0 * ring.rMount];
            const p1 = [c0 * (ring.rMount + ring.spreadOut * 0.38 * lenVar), L.colH + ring.archLift * 0.52 * liftVar, s0 * (ring.rMount + ring.spreadOut * 0.38 * lenVar)];
            const p2 = [c1 * (ring.rMount + ring.spreadOut * 0.82 * lenVar), L.colH + ring.archLift * 0.96 * liftVar, s1 * (ring.rMount + ring.spreadOut * 0.82 * lenVar)];
            const p3 = [c1 * (ring.rMount + ring.spreadOut * 1.02 * lenVar), L.colH + (ring.archLift * 1.08 + ring.len * 0.22) * liftVar, s1 * (ring.rMount + ring.spreadOut * 1.02 * lenVar)];

            const radii = [ring.rBase, ring.rBase * 0.78, ring.rBase * 0.54, ring.rBase * 0.62];
            const tGeo = makeTaperedTube([p0, p1, p2, p3], radii, tubSeg, radSeg, { capEnds: true });
            const tMesh = makeMesh(`tentacle_${ring.tag}_${i + 1}`, tGeo, i % 3 === 0 ? matColumn : matTentacle);
            crownPivot.add(tMesh);

            const bulb = makeMesh(`tentacle_bulb_${ring.tag}_${i + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(p3[0], p3[1], p3[2]);
            dirVec.set(p3[0] - p2[0], p3[1] - p2[1], p3[2] - p2[2]).normalize();
            bulb.quaternion.setFromUnitVectors(upVec, dirVec);
            bulb.scale.setScalar(ring.bulbScale * (0.9 + rand() * 0.2));
            crownPivot.add(bulb);
        }
    }

    // --- 4. Hero Asymmetry & Reef Cluster (Juvenile Bud, Tube Corals, Barnacles, Bioluminescent Spores) ---
    if (hasReefCluster) {
        // Asymmetric juvenile anemone bud on front-right reef shelf (+X, +Z)
        const budX = 0.28 * S, budY = 0.16 * S, budZ = 0.18 * S;
        const budColPts = [
            [0, -0.02 * S],
            [0.095 * S, 0.0],
            [0.082 * S, 0.06 * S],
            [0.105 * S, 0.12 * S],
            [0.065 * S, 0.13 * S],
            [0, 0.115 * S]
        ];
        const budCol = markNamedPart(makeMesh('anemone_bud_column', makeLatheProfile(budColPts, lodSeg(14, 10)), matColumn));
        budCol.position.set(budX, budY, budZ);
        budCol.rotation.set(0.14, 0, -0.18);
        animGroup.add(budCol);

        for (let j = 0; j < 6; j++) {
            const bAng = (j / 6) * Math.PI * 2 + 0.3;
            const bc = Math.cos(bAng), bs = Math.sin(bAng);
            const bp0 = [budX + bc * 0.055 * S, budY + 0.105 * S, budZ + bs * 0.055 * S];
            const bp1 = [budX + bc * 0.11 * S, budY + 0.19 * S, budZ + bs * 0.11 * S];
            const bp2 = [budX + bc * 0.14 * S, budY + 0.24 * S, budZ + bs * 0.14 * S];
            const btGeo = makeTaperedTube([bp0, bp1, bp2], [0.018 * S, 0.013 * S, 0.015 * S], 5, 6, { capEnds: true });
            animGroup.add(makeMesh(`bud_tentacle_${j + 1}`, btGeo, matTentacle));

            const bBulb = makeMesh(`bud_bulb_${j + 1}`, bulbGeo, matGlow, false);
            bBulb.position.set(bp2[0], bp2[1], bp2[2]);
            dirVec.set(bp2[0] - bp1[0], bp2[1] - bp1[1], bp2[2] - bp1[2]).normalize();
            bBulb.quaternion.setFromUnitVectors(upVec, dirVec);
            bBulb.scale.setScalar(0.56);
            animGroup.add(bBulb);
        }

        // Asymmetric tube coral cluster on rear-left reef flank (-X, -Z) for rich back_34 & top_down silhouette
        const coralSpecs = [
            { x: -0.28 * S, y: 0.16 * S, z: -0.18 * S, h: 0.24 * S, r: 0.044 * S, tiltX: -0.16, tiltZ: 0.22 },
            { x: -0.22 * S, y: 0.17 * S, z: -0.25 * S, h: 0.19 * S, r: 0.036 * S, tiltX: -0.24, tiltZ: 0.12 },
            { x: -0.34 * S, y: 0.14 * S, z: -0.10 * S, h: 0.16 * S, r: 0.032 * S, tiltX: -0.06, tiltZ: 0.28 }
        ];
        for (const [ci, cs] of coralSpecs.entries()) {
            const tcPts = [
                [0, -0.02 * S],
                [cs.r * 1.1, 0.0],
                [cs.r * 0.88, cs.h * 0.55],
                [cs.r * 1.18, cs.h],
                [cs.r * 0.62, cs.h * 0.96],
                [cs.r * 0.52, cs.h * 0.72],
                [0, cs.h * 0.68]
            ];
            const tcMesh = markNamedPart(makeMesh(`tube_coral_${ci + 1}`, makeLatheProfile(tcPts, lodSeg(12, 8)), matCoral));
            tcMesh.position.set(cs.x, cs.y, cs.z);
            tcMesh.rotation.set(cs.tiltX, ci * 0.9, cs.tiltZ);
            animGroup.add(tcMesh);
        }

        // Pearlescent barnacle cones along front-left & rear-right rock rims
        const barnGeo = makeLatheProfile([
            [0, -0.01 * S], [0.046 * S, 0.0], [0.034 * S, 0.042 * S], [0.020 * S, 0.048 * S], [0.016 * S, 0.028 * S], [0, 0.025 * S]
        ], lodSeg(10, 6));
        for (const [bi, bx, by, bz, sc] of [
            [1, -0.18 * S, 0.14 * S, 0.26 * S, 1.05],
            [2, -0.10 * S, 0.13 * S, 0.31 * S, 0.78],
            [3, 0.20 * S, 0.14 * S, -0.25 * S, 0.95]
        ]) {
            const barn = makeMesh(`reef_barnacle_${bi}`, barnGeo, matShell);
            barn.position.set(bx, by, bz);
            barn.scale.setScalar(sc);
            barn.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
            animGroup.add(barn);
        }
        barnGeo.dispose();

        // Floating bioluminescent spore beads above oral disc (marked allowFloat = true)
        const sporeGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.08 });
        for (const [si, sx, sy, sz, sc] of [
            [1, 0.09 * S, 0.26 * S, 0.06 * S, 1.0],
            [2, -0.11 * S, 0.32 * S, -0.05 * S, 0.82],
            [3, 0.02 * S, 0.37 * S, -0.09 * S, 0.68]
        ]) {
            const spore = makeMesh(`biolum_spore_${si}`, sporeGeo, matGlow, false);
            spore.position.set(sx, sy, sz);
            spore.scale.setScalar(sc);
            spore.userData.allowFloat = true;
            corePivot.add(spore);
        }
        sporeGeo.dispose();
    }

    bulbGeo.dispose();

    // --- 5. Standard Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, 0.02 * S, L.rRock + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', corePivot, [0, 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(rockBase, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(crownPivot, { name: 'col_anemone_crown', type: 'sphere', parentNode: crownPivot, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}