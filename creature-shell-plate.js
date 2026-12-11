// Asset: creature_shell_plate | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi armored creature carapace plate loot drop with overlapping scutes,
// optional keratin spine tiers, hunter's leather harvest harness, and bioluminescent marrow core.

export const meta = {
    id: 'creature_shell_plate',
    name: 'Creature Shell Plate',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material', 'armor_component'],
    sceneTags: ['creature', 'shell', 'carapace', 'plate', 'chitin', 'loot', 'pickup', 'crafting', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        species: { type: 'select', group: 'style', default: 'obsidian_beetle', options: ['obsidian_beetle', 'jade_leviathan', 'amber_scarab', 'abyssal_crab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        spineTier: { type: 'select', group: 'structure', default: 'ridged', options: ['smooth', 'ridged', 'spiked'] },
        hasBindingStraps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Beetle Carapace',
            values: { species: 'obsidian_beetle', accentColor: '', plateThickness: 1.0, spineTier: 'ridged', hasBindingStraps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Amber Scute',
            values: { species: 'amber_scarab', accentColor: '', plateThickness: 0.75, spineTier: 'smooth', hasBindingStraps: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Elder Jade Leviathan Plate',
            values: { species: 'jade_leviathan', accentColor: '', plateThickness: 1.35, spineTier: 'spiked', hasBindingStraps: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Abyssal Shell',
            values: { species: 'abyssal_crab', accentColor: '#00E5FF', plateThickness: 1.15, spineTier: 'spiked', hasBindingStraps: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Spiked Scarab Plate',
            values: { species: 'amber_scarab', accentColor: '#FF9E2C', plateThickness: 0.9, spineTier: 'spiked', hasBindingStraps: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['monster_fang_trophy', 'chitin_buckler_shield', 'alchemist_venom_vial', 'carapace_pauldron_guard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeCurvedPatch,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const species = pick(options.species, ['obsidian_beetle', 'jade_leviathan', 'amber_scarab', 'abyssal_crab'], 'obsidian_beetle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateThickness = clamp(options.plateThickness, 0.75, 1.35, 1.0);
    const spineTier = pick(options.spineTier, ['smooth', 'ridged', 'spiked'], 'ridged');
    const hasBindingStraps = options.hasBindingStraps !== undefined ? Boolean(options.hasBindingStraps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ species, accentColor, plateThickness, spineTier, hasBindingStraps, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity: spineTier === 'spiked' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        obsidian_beetle: { chitin: '#2F384A', trim: '#1E2430', bone: '#E4D7C3', horn: '#524B47', leather: '#5A3A22', brass: '#D4A24C', glow: '#38BDF8' },
        jade_leviathan: { chitin: '#2A6F58', trim: '#1B493B', bone: '#E6DEC8', horn: '#6A6252', leather: '#52341F', brass: '#D9AE5B', glow: '#34D399' },
        amber_scarab: { chitin: '#A85524', trim: '#6B3314', bone: '#F0E1C6', horn: '#5B4230', leather: '#4D2F1C', brass: '#E2B454', glow: '#FF9E2C' },
        abyssal_crab: { chitin: '#54325E', trim: '#321D3B', bone: '#DFD6E8', horn: '#4B4457', leather: '#473026', brass: '#C49A52', glow: '#FF3B6B' }
    };
    const pal = PALETTES[species] || PALETTES.obsidian_beetle;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plateThickness,
        halfW: 0.215 * S,
        halfD: 0.255 * S,
        rimH: 0.042 * S,
        domeH: 0.145 * S * plateThickness,
        scuteThick: 0.016 * S * (0.85 + 0.15 * plateThickness),
        rCore: 0.036 * S,
        rTag: 0.038 * S,
        tagH: 0.011 * S,
        rStud: 0.013 * S
    });

    const matChitin = makeMat('mat_shell_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.34, metalness: 0.14, hdrMetalness: 0.36,
        microKind: 'scales', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_shell_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.08,
        microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBone = makeMat('mat_shell_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.72, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_shell_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.78, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_shell_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_shell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_shell_vein', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.38,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A221B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F5DFB0';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.quadraticCurveTo(w * 0.76, h * 0.38, w * 0.68, h * 0.72);
        ctx.lineTo(w * 0.5, h * 0.80);
        ctx.lineTo(w * 0.32, h * 0.72);
        ctx.quadraticCurveTo(w * 0.24, h * 0.38, w * 0.5, h * 0.20);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#2A221B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.moveTo(w * 0.32, h * 0.44);
        ctx.lineTo(w * 0.68, h * 0.44);
        ctx.moveTo(w * 0.34, h * 0.60);
        ctx.lineTo(w * 0.66, h * 0.60);
        ctx.stroke();

        ctx.fillStyle = '#E6B84C';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLASS-A', w * 0.5, h * 0.86, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.species] || PALETTES.obsidian_beetle;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shell_chitin) matByName.mat_shell_chitin.color.set(p.chitin);
        if (matByName.mat_shell_trim) matByName.mat_shell_trim.color.set(p.trim);
        if (matByName.mat_shell_bone) matByName.mat_shell_bone.color.set(p.bone);
        if (matByName.mat_shell_horn) matByName.mat_shell_horn.color.set(p.horn);
        if (matByName.mat_shell_leather) matByName.mat_shell_leather.color.set(p.leather);
        if (matByName.mat_shell_brass) matByName.mat_shell_brass.color.set(p.brass);
        if (matByName.mat_shell_vein) {
            matByName.mat_shell_vein.color.set(g);
            setDayEmissive(matByName.mat_shell_vein, g, 0.28);
            setNightEmissive(matByName.mat_shell_vein, g, 1.38);
        }
    });

    const evalShellY = (x, z) => {
        const nx = x / L.halfW;
        const nz = z / L.halfD;
        const r2 = Math.min(1, nx * nx + nz * nz);
        const dome = Math.pow(Math.max(0, 1 - r2), 0.62);
        const archBias = 1 + 0.08 * nz;
        return L.rimH * 0.65 + L.domeH * dome * archBias;
    };

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.halfW * 0.90, 0],
        [L.halfW * 1.02, L.rimH * 0.36],
        [L.halfW * 0.98, L.rimH * 0.86],
        [L.halfW * 0.84, L.rimH],
        [0, L.rimH * 0.92]
    ], 22, [1.0, 1.0, L.halfD / L.halfW]));
    animGroup.add(markNamedPart(makeMesh('shell_ventral_rim', rimGeo, matTrim)));
    rimGeo.dispose();

    const liningGeo = makeLatheProfile([
        [0, L.rimH * 0.28],
        [L.halfW * 0.82, L.rimH * 0.28],
        [L.halfW * 0.84, L.rimH * 1.15],
        [0, L.rimH * 1.25]
    ], 18, [1.0, 1.0, (L.halfD * 0.94) / L.halfW]);
    animGroup.add(markNamedPart(makeMesh('shell_inner_lining', liningGeo, matBone)));
    liningGeo.dispose();

    const domePath = [];
    const domeStations = [];
    const zSteps = 8;
    for (let i = 0; i <= zSteps; i++) {
        const u = i / zSteps;
        const z = -L.halfD * 0.94 + u * L.halfD * 1.88;
        const nz = z / L.halfD;
        const wZ = L.halfW * Math.sqrt(Math.max(0.05, 1 - nz * nz));
        const profile = [];
        const pSeg = 14;
        for (let k = 0; k < pSeg; k++) {
            const ang = (k / pSeg) * Math.PI * 2;
            const px = wZ * Math.cos(ang);
            const sa = Math.sin(ang);
            const topY = evalShellY(px, z);
            const baseY = L.rimH * 0.34;
            const py = sa >= 0
                ? baseY + (topY - baseY) * (0.28 + 0.72 * Math.pow(sa, 0.78))
                : baseY + (topY - baseY) * 0.14 * (1 + sa);
            profile.push([px, py]);
        }
        domePath.push([0, 0, z]);
        domeStations.push({ t: u, profile });
    }
    const domeGeo = bakeConvexEdgeHighlight(makeLoftSurface(domePath, domeStations, {
        tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }));
    animGroup.add(markNamedPart(makeMesh('shell_main_dome', domeGeo, matChitin)));
    domeGeo.dispose();

    const scuteSpecs = [
        { name: 'scute_rear', z: -L.halfD * 0.44, w: L.halfW * 1.24, h: L.halfD * 0.56, curvX: 0.048 * S, curvY: 0.022 * S, tiltX: -0.14, yLift: 0.004 * S },
        { name: 'scute_mid', z: 0.01 * S, w: L.halfW * 1.44, h: L.halfD * 0.64, curvX: 0.058 * S, curvY: 0.026 * S, tiltX: 0.02, yLift: 0.011 * S },
        { name: 'scute_front', z: L.halfD * 0.44, w: L.halfW * 1.16, h: L.halfD * 0.52, curvX: 0.044 * S, curvY: 0.024 * S, tiltX: 0.22, yLift: 0.005 * S }
    ];
    for (const sc of scuteSpecs) {
        const sGeo = bakeConvexEdgeHighlight(makeCurvedPatch(sc.w, sc.h, L.scuteThick, sc.curvX, sc.curvY, { segX: 8, segY: 6, oval: 0.55 }));
        const sMesh = markNamedPart(makeMesh(sc.name, sGeo, matChitin));
        sMesh.position.set(0, evalShellY(0, sc.z) + sc.yLift, sc.z);
        sMesh.rotation.set(-Math.PI * 0.5 + sc.tiltX, 0, 0);
        animGroup.add(sMesh);
        sGeo.dispose();
    }

    const latSpecs = [
        { name: 'lateral_scute_fl', sgn: 1, z: L.halfD * 0.26, yaw: 0.24, roll: -0.58 },
        { name: 'lateral_scute_fr', sgn: -1, z: L.halfD * 0.26, yaw: -0.24, roll: 0.58 },
        { name: 'lateral_scute_rl', sgn: 1, z: -L.halfD * 0.28, yaw: -0.22, roll: -0.54 },
        { name: 'lateral_scute_rr', sgn: -1, z: -L.halfD * 0.28, yaw: 0.22, roll: 0.54 }
    ];
    for (const ls of latSpecs) {
        const lx = ls.sgn * L.halfW * 0.68;
        const lGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.halfW * 0.56, L.halfD * 0.50, L.scuteThick * 0.88, 0.022 * S, 0.018 * S, { segX: 6, segY: 5, oval: 0.42 }));
        const lMesh = makeMesh(ls.name, lGeo, matTrim);
        lMesh.position.set(lx, evalShellY(lx, ls.z) + 0.002 * S, ls.z);
        lMesh.rotation.set(-Math.PI * 0.5, ls.yaw, ls.roll);
        animGroup.add(lMesh);
        lGeo.dispose();
    }

    const prowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 0.72, 0.032 * S, 0.072 * S, 0.010 * S, 2, 2.4, 0.82));
    const prowMesh = markNamedPart(makeMesh('prow_crest_plate', prowGeo, matTrim));
    prowMesh.position.set(0, L.rimH * 0.92, L.halfD * 0.84);
    prowMesh.rotation.x = 0.28;
    animGroup.add(prowMesh);
    prowGeo.dispose();

    const pygalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 0.64, 0.028 * S, 0.068 * S, 0.009 * S, 2, 2.4, 0.86));
    const pygalMesh = markNamedPart(makeMesh('pygal_tail_plate', pygalGeo, matTrim));
    pygalMesh.position.set(0, L.rimH * 0.86, -L.halfD * 0.86);
    pygalMesh.rotation.x = -0.24;
    animGroup.add(pygalMesh);
    pygalGeo.dispose();

    const seamPts = [];
    for (let k = 0; k <= 8; k++) {
        const z = -L.halfD * 0.78 + (k / 8) * L.halfD * 1.56;
        seamPts.push([0, evalShellY(0, z) + 0.012 * S, z]);
    }
    const seamGeo = makeTaperedTube(seamPts, [0.009 * S, 0.016 * S, 0.010 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    animGroup.add(makeMesh('dorsal_seam_trim', seamGeo, matTrim));
    seamGeo.dispose();

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const veinPts = [];
        for (let k = 0; k <= 7; k++) {
            const u = k / 7;
            const z = -L.halfD * 0.62 + u * L.halfD * 1.24;
            const x = sgn * L.halfW * (0.28 + 0.16 * Math.sin(u * Math.PI));
            veinPts.push([x, evalShellY(x, z) + 0.009 * S, z]);
        }
        const veinGeo = makeTaperedTube(veinPts, [0.004 * S, 0.008 * S, 0.004 * S], 12, 6, { profile: 'round' });
        animGroup.add(makeMesh(`vein_${sideTag}`, veinGeo, matGlow, false));
        veinGeo.dispose();
    }

    const coreApexY = evalShellY(0, 0.01 * S) + L.scuteThick * 0.85;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreApexY, 0.01 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rCore * 1.32, -0.012 * S],
        [L.rCore * 1.24, 0.014 * S],
        [L.rCore * 0.94, 0.018 * S],
        [L.rCore * 0.82, 0.004 * S],
        [0, 0.004 * S]
    ], 12));
    corePivot.add(markNamedPart(makeMesh('shell_core_bezel', bezelGeo, matBrass)));
    bezelGeo.dispose();

    const rawCrystal = new THREE.OctahedronGeometry(L.rCore * 0.96, 0);
    rawCrystal.scale(1.0, 0.82, 1.24);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrystal, true));
    const crystalMesh = markNamedPart(makeMesh('shell_core_crystal', crystalGeo, matGlow, false));
    crystalMesh.position.set(0, 0.014 * S, 0);
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const sx = Math.cos(ang) * L.halfW * 0.93;
        const sz = Math.sin(ang) * L.halfD * 0.93;
        const stud = makeMesh(`marginal_stud_${i + 1}`, studGeo, matHorn);
        stud.position.set(sx, L.rimH * 0.62, sz);
        stud.scale.set(1.15, 0.72, 1.15);
        stud.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        animGroup.add(stud);
    }
    studGeo.dispose();

    if (spineTier === 'ridged' || spineTier === 'spiked') {
        const keelZ = [-L.halfD * 0.60, -L.halfD * 0.24, L.halfD * 0.28, L.halfD * 0.60];
        const keelProfile = [
            [-0.036 * S, 0],
            [0.034 * S, 0],
            [0.014 * S, 0.038 * S * plateThickness],
            [-0.026 * S, 0.030 * S * plateThickness]
        ];
        for (let i = 0; i < keelZ.length; i++) {
            const kz = keelZ[i];
            const kGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keelProfile, 0.020 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }));
            const kMesh = makeMesh(`dorsal_keel_${i + 1}`, kGeo, matHorn);
            kMesh.position.set(0, evalShellY(0, kz) + 0.004 * S, kz);
            animGroup.add(kMesh);
            kGeo.dispose();
        }

        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.056 * S, 0.008 * S, 2, 2.3, 0.72));
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const bx = sgn * L.halfW * 0.44;
            const bz = L.halfD * 0.34;
            const boss = makeMesh(`shoulder_boss_${sideTag}`, bossGeo, matHorn);
            boss.position.set(bx, evalShellY(bx, bz) + 0.006 * S, bz);
            boss.rotation.set(0.18, sgn * 0.24, -sgn * 0.36);
            animGroup.add(boss);
        }
        bossGeo.dispose();
    }

    if (spineTier === 'spiked') {
        const hornSpecs = [
            { idx: 1, z: -L.halfD * 0.42, h: 0.082 * S * plateThickness, r0: 0.016 * S, sweep: -0.042 * S },
            { idx: 2, z: -L.halfD * 0.14, h: 0.098 * S * plateThickness, r0: 0.019 * S, sweep: -0.050 * S },
            { idx: 3, z: L.halfD * 0.42, h: 0.070 * S * plateThickness, r0: 0.015 * S, sweep: -0.034 * S }
        ];
        for (const hs of hornSpecs) {
            const y0 = evalShellY(0, hs.z) - 0.006 * S;
            const hGeo = makeTaperedTube([
                [0, y0, hs.z],
                [0, y0 + hs.h * 0.55, hs.z + hs.sweep * 0.38],
                [0, y0 + hs.h, hs.z + hs.sweep]
            ], [hs.r0, hs.r0 * 0.58, 0.003 * S], 8, 7, { profile: 'round' });
            animGroup.add(makeMesh(`dorsal_horn_${hs.idx}`, hGeo, matHorn));
            hGeo.dispose();
        }

        const sideSpikeSpecs = [
            { name: 'side_spike_fl', sgn: 1, z: L.halfD * 0.34 },
            { name: 'side_spike_fr', sgn: -1, z: L.halfD * 0.34 },
            { name: 'side_spike_rl', sgn: 1, z: -L.halfD * 0.32 },
            { name: 'side_spike_rr', sgn: -1, z: -L.halfD * 0.32 }
        ];
        for (const sp of sideSpikeSpecs) {
            const bx = sp.sgn * L.halfW * 0.80;
            const by = evalShellY(bx, sp.z) - 0.006 * S;
            const spGeo = makeTaperedTube([
                [bx, by, sp.z],
                [bx + sp.sgn * 0.036 * S, by + 0.022 * S, sp.z - 0.014 * S],
                [bx + sp.sgn * 0.068 * S, by + 0.048 * S, sp.z - 0.034 * S]
            ], [0.015 * S, 0.009 * S, 0.0025 * S], 7, 6, { profile: 'round' });
            animGroup.add(makeMesh(sp.name, spGeo, matHorn));
            spGeo.dispose();
        }
    }

    if (hasBindingStraps) {
        const strapZList = [
            { name: 'strap_fwd', z: L.halfD * 0.24 },
            { name: 'strap_aft', z: -L.halfD * 0.26 }
        ];
        for (const st of strapZList) {
            const nz = st.z / L.halfD;
            const spanW = L.halfW * Math.sqrt(Math.max(0.25, 1 - nz * nz));
            const pts = [];
            for (let k = 0; k <= 10; k++) {
                const u = (k / 10) * 2 - 1;
                const x = u * spanW * 0.99;
                const edgeDrop = Math.abs(u) > 0.92 ? -0.012 * S : 0;
                const y = Math.max(L.rimH * 0.28, evalShellY(x, st.z) + L.scuteThick * 0.72 + edgeDrop);
                pts.push([x, y, st.z]);
            }
            const strapGeo = makeTaperedTube(pts, 0.013 * S, 14, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
            animGroup.add(markNamedPart(makeMesh(st.name, strapGeo, matLeather)));
            strapGeo.dispose();
        }

        const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.042 * S, 0.004 * S, 2, 2.4));
        const bucklePinGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.2);
        for (const [tag, sgn, bz] of [['l', 1, -L.halfD * 0.26], ['r', -1, L.halfD * 0.24]]) {
            const bx = sgn * L.halfW * 0.62;
            const by = evalShellY(bx, bz) + L.scuteThick * 0.85;
            const bGroup = makeGroup(`buckle_${tag}_group`);
            bGroup.position.set(bx, by, bz);
            bGroup.rotation.set(0, 0, -sgn * 0.44);
            bGroup.add(makeMesh(`buckle_${tag}_frame`, buckleFrameGeo, matBrass));
            const pin = makeMesh(`buckle_${tag}_pin`, bucklePinGeo, matBrass);
            pin.position.set(0, 0.006 * S, 0);
            bGroup.add(pin);
            animGroup.add(bGroup);
        }
        buckleFrameGeo.dispose();
        bucklePinGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        const rivetCoords = [
            [L.halfW * 0.42, L.halfD * 0.24],
            [-L.halfW * 0.42, L.halfD * 0.24],
            [L.halfW * 0.42, -L.halfD * 0.26],
            [-L.halfW * 0.42, -L.halfD * 0.26]
        ];
        for (let i = 0; i < rivetCoords.length; i++) {
            const [rx, rz] = rivetCoords[i];
            const riv = makeMesh(`strap_rivet_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(rx, evalShellY(rx, rz) + L.scuteThick * 0.86, rz);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const tagAnchor = makeGroup('harvest_tag_anchor');
        const tx = L.halfW * 0.54;
        const tz = L.halfD * 0.24;
        tagAnchor.position.set(tx, evalShellY(tx, tz) + L.scuteThick * 0.82, tz);
        tagAnchor.rotation.set(0.20, -0.24, -0.44);
        animGroup.add(tagAnchor);

        const tagDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rTag, 0],
            [L.rTag, L.tagH * 0.72],
            [L.rTag * 0.88, L.tagH],
            [0, L.tagH]
        ], 16));
        const tagDisc = markNamedPart(makeMesh('harvest_tag_disc', tagDiscGeo, matBrass));
        tagAnchor.add(tagDisc);
        tagDiscGeo.dispose();

        mountSurfaceDecal('harvest_tag_crest', tagDisc, matTagDecal, [L.rTag * 1.54, L.rTag * 1.54], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: tagAnchor
        });
    }

    addSocket('pickup_center', animGroup, [0, L.rimH + L.domeH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_shell_plate_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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