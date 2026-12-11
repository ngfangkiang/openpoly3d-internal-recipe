// Asset: creature_shell_plate | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi monster carapace loot drop with layered chitin scutes,
// optional dorsal osteoderm spines, hunter harness strap, and bioluminescent core.

export const meta = {
    id: 'creature_shell_plate',
    name: 'Creature Shell Plate',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'crafting_material'],
    sceneTags: ['creature', 'shell', 'carapace', 'chitin', 'plate', 'monster_loot', 'loot', 'pickup', 'crafting', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateArch: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasSpinalCrest: { type: 'boolean', group: 'structure', default: true },
        hasBindingStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Armored Carapace Plate',
            values: { rarity: 'epic', accentColor: '', plateArch: 1.0, hasSpinalCrest: true, hasBindingStrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Chitin Scale',
            values: { rarity: 'common', accentColor: '', plateArch: 0.75, hasSpinalCrest: false, hasBindingStrap: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Apex Behemoth Plate',
            values: { rarity: 'legendary', accentColor: '', plateArch: 1.25, hasSpinalCrest: true, hasBindingStrap: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Shell',
            values: { rarity: 'rare', accentColor: '#00E5FF', plateArch: 1.05, hasSpinalCrest: true, hasBindingStrap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unbound Raw Carapace',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', plateArch: 1.15, hasSpinalCrest: true, hasBindingStrap: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['monster_fang_bundle', 'chitin_tower_shield', 'alchemical_ichor_vial', 'hunter_trophy_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLoftSurface, makeCurvedPatch, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateArch = clamp(options.plateArch, 0.75, 1.25, 1.0);
    const hasSpinalCrest = options.hasSpinalCrest !== undefined ? Boolean(options.hasSpinalCrest) : true;
    const hasBindingStrap = options.hasBindingStrap !== undefined ? Boolean(options.hasBindingStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plateArch, hasSpinalCrest, hasBindingStrap, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: {
            chitin: '#5E6B5A',
            scute: '#485546',
            bone: '#E6D9C2',
            leather: '#6E4726',
            hardware: '#8E99A8',
            core: '#7BE382'
        },
        rare: {
            chitin: '#2E6288',
            scute: '#1E4668',
            bone: '#E8E2D0',
            leather: '#5A3A22',
            hardware: '#B8C4D0',
            core: '#00E5FF'
        },
        epic: {
            chitin: '#5A3B7A',
            scute: '#3F275C',
            bone: '#EFE4CE',
            leather: '#5C3724',
            hardware: '#D4A24C',
            core: '#FF9E2C'
        },
        legendary: {
            chitin: '#8B2D3B',
            scute: '#5C1B28',
            bone: '#F3E8D2',
            leather: '#4B2B1C',
            hardware: '#E6B84C',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        halfW: 0.225 * S,
        halfD: 0.245 * S,
        domeH: 0.165 * S * plateArch,
        rimThick: 0.016 * S,
        coreZ: 0.018 * S,
        rCoreBezel: 0.046 * S,
        rCoreGem: 0.032 * S,
        tagW: 0.072 * S,
        tagH: 0.056 * S,
        tagD: 0.008 * S
    });

    const matChitin = makeMat('mat_shell_chitin', 'primary_surface', {
        color: pal.chitin,
        roughness: 0.44,
        metalness: 0.06,
        microKind: 'scales',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm'
    });
    const matScute = makeMat('mat_shell_scute', 'secondary_trim', {
        color: pal.scute,
        roughness: 0.34,
        metalness: 0.10,
        microKind: 'scales',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm'
    });
    const matBone = makeMat('mat_shell_bone', 'organic_skin', {
        color: pal.bone,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_shell_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_shell_brass', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_shell_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matTagPaper = makeMat('mat_shell_tag_paper', 'wood_natural', {
        color: '#EFE2C6',
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matTagDecal = makeCanvasDecal('mat_shell_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#3B2618';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.20);
        ctx.lineTo(w * 0.68, h * 0.36);
        ctx.lineTo(w * 0.62, h * 0.56);
        ctx.lineTo(w * 0.38, h * 0.56);
        ctx.lineTo(w * 0.32, h * 0.36);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#EFE2C6';
        ctx.lineWidth = Math.max(2, w * 0.02);
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.50, h * 0.52);
        ctx.stroke();
        ctx.fillStyle = '#5A2C1D';
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLASS IV', w * 0.50, h * 0.76, w * 0.76);
    }, { size: 256, roughness: 0.74, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_shell_chitin) matByName.mat_shell_chitin.color.set(p.chitin);
        if (matByName.mat_shell_scute) matByName.mat_shell_scute.color.set(p.scute);
        if (matByName.mat_shell_bone) matByName.mat_shell_bone.color.set(p.bone);
        if (matByName.mat_shell_leather) matByName.mat_shell_leather.color.set(p.leather);
        if (matByName.mat_shell_brass) matByName.mat_shell_brass.color.set(p.hardware);
        if (matByName.mat_shell_core) {
            matByName.mat_shell_core.color.set(cHex);
            setDayEmissive(matByName.mat_shell_core, cHex, 0.35);
            setNightEmissive(matByName.mat_shell_core, cHex, 1.45);
        }
    });

    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const evalWidthFrac = (u) => 0.30 + 0.70 * Math.pow(Math.sin(Math.PI * clamp01(u)), 0.62);
    const evalHeightFrac = (u) => 0.30 + 0.70 * Math.pow(Math.sin(Math.PI * clamp01(u)), 0.74);
    const evalShellTopY = (x, z) => {
        const u = clamp01((z + L.halfD) / (2 * L.halfD));
        const wAtZ = L.halfW * evalWidthFrac(u);
        const hAtZ = L.domeH * evalHeightFrac(u);
        const nx = Math.max(-0.98, Math.min(0.98, x / Math.max(wAtZ, 0.001)));
        const sinT = Math.sqrt(Math.max(0, 1 - nx * nx));
        return hAtZ * (0.14 + 0.86 * Math.pow(sinT, 0.82));
    };
    const evalShellSlopeZ = (x, z) => {
        const eps = 0.012 * S;
        const yF = evalShellTopY(x, z + eps);
        const yB = evalShellTopY(x, z - eps);
        return Math.atan2(yB - yF, 2 * eps);
    };

    const shellProfile2D = [];
    const upperPts = 11;
    for (let i = 0; i <= upperPts; i++) {
        const th = (i / upperPts) * Math.PI;
        const px = Math.cos(th);
        const py = 0.14 + 0.86 * Math.pow(Math.sin(th), 0.82);
        shellProfile2D.push([px, py]);
    }
    shellProfile2D.push([-0.92, 0.0], [-0.45, 0.018], [0.0, 0.026], [0.45, 0.018], [0.92, 0.0]);

    const stationUs = [0.0, 0.12, 0.28, 0.50, 0.72, 0.88, 1.0];
    const loftPath = stationUs.map((u) => [0, 0, -L.halfD + u * 2 * L.halfD]);
    const loftStations = stationUs.map((u) => ({
        t: u,
        profile: shellProfile2D,
        scaleX: L.halfW * evalWidthFrac(u),
        scaleY: L.domeH * evalHeightFrac(u)
    }));

    const domeGeo = bakeConvexEdgeHighlight(
        makeLoftSurface(loftPath, loftStations, {
            tubularSeg: 18,
            radialSeg: 16,
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothStep: true,
            smoothCapNormals: true
        })
    );
    animGroup.add(markNamedPart(makeMesh('shell_primary_dome', domeGeo, matChitin)));
    domeGeo.dispose();

    const rimPts = [];
    const rimSamples = 28;
    for (let i = 0; i < rimSamples; i++) {
        const ang = (i / rimSamples) * Math.PI * 2;
        const z = Math.sin(ang) * (L.halfD * 0.96);
        const u = clamp01((z + L.halfD) / (2 * L.halfD));
        const x = Math.cos(ang) * (L.halfW * evalWidthFrac(u) * 0.97);
        rimPts.push([x, L.rimThick * 0.95, z]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, L.rimThick, 28, 8, { closed: true, profile: 'round' }));
    animGroup.add(markNamedPart(makeMesh('shell_ventral_rim', rimGeo, matBone)));
    rimGeo.dispose();

    const scuteSpecs = [
        { name: 'shell_scute_front', z: 0.105 * S, w: 0.25 * S, d: 0.135 * S, thick: 0.022 * S, lift: 0.008 * S },
        { name: 'shell_scute_mid', z: -0.005 * S, w: 0.30 * S, d: 0.155 * S, thick: 0.024 * S, lift: 0.011 * S },
        { name: 'shell_scute_rear', z: -0.115 * S, w: 0.24 * S, d: 0.130 * S, thick: 0.021 * S, lift: 0.008 * S }
    ];
    for (const sc of scuteSpecs) {
        const patchGeo = bakeConvexEdgeHighlight(
            makeCurvedPatch(sc.w, sc.d, sc.thick, 0.34 * plateArch, 0.18 * plateArch, { segX: 8, segY: 6, oval: 0.45 })
        );
        const scMesh = makeMesh(sc.name, patchGeo, matScute);
        const topY = evalShellTopY(0, sc.z);
        scMesh.position.set(0, topY + sc.lift, sc.z);
        scMesh.rotation.set(-Math.PI * 0.5 + evalShellSlopeZ(0, sc.z), 0, 0);
        animGroup.add(markNamedPart(scMesh));
        patchGeo.dispose();
    }

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.095 * S, 0.008 * S, 2, 2.35, 0.88));
    for (const [si, side] of ['l', 'r'].entries()) {
        const sgn = si === 0 ? 1 : -1;
        for (const [fi, zFrac] of [-0.46, 0.02, 0.48].entries()) {
            const zPos = zFrac * L.halfD;
            const u = clamp01((zPos + L.halfD) / (2 * L.halfD));
            const xEdge = sgn * (L.halfW * evalWidthFrac(u) * 0.90);
            const yFlange = Math.max(0.022 * S, evalShellTopY(xEdge, zPos) + 0.004 * S);
            const flMesh = makeMesh(`shell_flange_${side}_${fi + 1}`, flangeGeo, matScute);
            flMesh.position.set(xEdge, yFlange, zPos);
            const yaw = sgn * (-zFrac * 0.38) + (rand() - 0.5) * 0.05;
            const roll = -sgn * (0.42 * plateArch);
            flMesh.rotation.set((rand() - 0.5) * 0.04, yaw, roll);
            animGroup.add(flMesh);
        }
    }
    flangeGeo.dispose();

    const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.056 * S, 0.010 * S, 2, 2.4, 0.82));
    const rearClasp = makeMesh('shell_rear_clasp', rearClaspGeo, matBone);
    rearClasp.position.set(0, evalShellTopY(0, -L.halfD * 0.84) + 0.004 * S, -L.halfD * 0.84);
    rearClasp.rotation.x = evalShellSlopeZ(0, -L.halfD * 0.84) - 0.25;
    animGroup.add(markNamedPart(rearClasp));
    rearClaspGeo.dispose();

    const coreBaseY = evalShellTopY(0, L.coreZ) + 0.014 * S;
    const coreSlopeX = evalShellSlopeZ(0, L.coreZ);
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rCoreBezel * 1.15, -0.016 * S],
        [L.rCoreBezel * 1.24, 0.008 * S],
        [L.rCoreBezel * 0.92, 0.022 * S],
        [L.rCoreBezel * 0.68, 0.012 * S],
        [0, 0.006 * S]
    ], 14));
    const bezelMesh = makeMesh('shell_core_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, coreBaseY, L.coreZ);
    bezelMesh.rotation.x = coreSlopeX;
    animGroup.add(markNamedPart(bezelMesh));
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreBaseY + 0.022 * S, L.coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    });
    const rawGemGeo = new THREE.OctahedronGeometry(L.rCoreGem, 0);
    rawGemGeo.scale(1.0, 0.72, 1.18);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGemGeo, true), 0.16);
    const coreMesh = makeMesh('shell_bio_core', gemGeo, matCore, false);
    coreMesh.rotation.x = coreSlopeX;
    corePivot.add(markNamedPart(coreMesh));
    gemGeo.dispose();

    const nodeRawGeo = new THREE.OctahedronGeometry(0.012 * S, 0);
    const nodeGeo = makeFaceted(nodeRawGeo, true);
    for (const [ni, nx, nz] of [
        [1, 0.072 * S, 0.056 * S],
        [2, -0.072 * S, 0.056 * S],
        [3, 0.068 * S, -0.062 * S],
        [4, -0.068 * S, -0.062 * S]
    ]) {
        const nMesh = makeMesh(`shell_fissure_node_${ni}`, nodeGeo, matCore, false);
        nMesh.position.set(nx, evalShellTopY(nx, nz) + 0.010 * S, nz);
        nMesh.scale.set(1.2, 0.65, 1.4);
        animGroup.add(nMesh);
    }
    nodeGeo.dispose();

    const bossGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bi, bx, bz, bs] of [
        [1, -0.105 * S, -0.095 * S, 1.15],
        [2, -0.132 * S, -0.055 * S, 0.90],
        [3, 0.112 * S, 0.098 * S, 1.05],
        [4, 0.088 * S, -0.118 * S, 0.85]
    ]) {
        const bMesh = makeMesh(`shell_boss_${bi}`, bossGeo, matBone);
        bMesh.position.set(bx, evalShellTopY(bx, bz) + 0.008 * S, bz);
        bMesh.scale.set(bs, bs * 0.65, bs);
        animGroup.add(bMesh);
    }
    bossGeo.dispose();

    if (hasSpinalCrest) {
        const spineDefs = [
            { z: 0.155 * S, h: 0.050 * S * plateArch, sweep: -0.022 * S, rBase: 0.017 * S },
            { z: 0.082 * S, h: 0.064 * S * plateArch, sweep: -0.030 * S, rBase: 0.020 * S },
            { z: -0.068 * S, h: 0.072 * S * plateArch, sweep: -0.036 * S, rBase: 0.021 * S },
            { z: -0.152 * S, h: 0.054 * S * plateArch, sweep: -0.034 * S, rBase: 0.017 * S }
        ];
        for (const [si, sp] of spineDefs.entries()) {
            const baseY = evalShellTopY(0, sp.z) - 0.012 * S;
            const pts = [
                [0, baseY, sp.z],
                [0, baseY + sp.h * 0.55, sp.z + sp.sweep * 0.45],
                [0, baseY + sp.h, sp.z + sp.sweep]
            ];
            const spGeo = bakeConvexEdgeHighlight(
                makeTaperedTube(pts, [sp.rBase, sp.rBase * 0.62, 0.003 * S], 8, 7, { profile: 'round' })
            );
            animGroup.add(markNamedPart(makeMesh(`shell_spine_${si + 1}`, spGeo, matBone)));
            spGeo.dispose();
        }

        for (const [si, side] of ['l', 'r'].entries()) {
            const sgn = si === 0 ? 1 : -1;
            const x0 = sgn * 0.135 * S;
            const z0 = -0.082 * S;
            const y0 = evalShellTopY(x0, z0) - 0.008 * S;
            const spurPts = [
                [x0, y0, z0],
                [x0 + sgn * 0.042 * S, y0 + 0.026 * S * plateArch, z0 - 0.028 * S],
                [x0 + sgn * 0.074 * S, y0 + 0.046 * S * plateArch, z0 - 0.058 * S]
            ];
            const spurGeo = bakeConvexEdgeHighlight(
                makeTaperedTube(spurPts, [0.018 * S, 0.011 * S, 0.003 * S], 8, 7, { profile: 'round' })
            );
            animGroup.add(markNamedPart(makeMesh(`shell_spur_${side}`, spurGeo, matBone)));
            spurGeo.dispose();
        }
    }

    if (hasBindingStrap) {
        const strapPts = [];
        const strapSamples = 14;
        for (let i = 0; i <= strapSamples; i++) {
            const t = i / strapSamples;
            const s = (t - 0.5) * 2;
            const x = s * 0.165 * S;
            const z = -s * 0.135 * S + 0.015 * S;
            const u = clamp01((z + L.halfD) / (2 * L.halfD));
            const xClamped = Math.max(-L.halfW * evalWidthFrac(u) * 0.94, Math.min(L.halfW * evalWidthFrac(u) * 0.94, x));
            const edgeDrop = Math.pow(Math.abs(s), 3) * 0.012 * S;
            const y = Math.max(0.018 * S, evalShellTopY(xClamped, z) + 0.016 * S - edgeDrop);
            strapPts.push([xClamped, y, z]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 18, 6, {
            profile: 'strap',
            aspect: 0.36,
            normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh('shell_strap_main', strapGeo, matLeather)));
        strapGeo.dispose();

        const crossPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const s = (t - 0.5) * 2;
            const x = s * 0.155 * S;
            const z = s * 0.085 * S + 0.045 * S;
            const y = Math.max(0.018 * S, evalShellTopY(x, z) + 0.014 * S);
            crossPts.push([x, y, z]);
        }
        const crossGeo = makeTaperedTube(crossPts, 0.013 * S, 14, 6, {
            profile: 'strap',
            aspect: 0.35,
            normalHint: [0, 1, 0]
        });
        animGroup.add(makeMesh('shell_strap_cross', crossGeo, matLeather));
        crossGeo.dispose();

        const bx = -0.095 * S;
        const bz = 0.092 * S;
        const by = evalShellTopY(bx, bz) + 0.022 * S;
        const buckleHost = makeGroup('shell_buckle_host');
        buckleHost.position.set(bx, by, bz);
        buckleHost.rotation.set(evalShellSlopeZ(bx, bz) + 0.12, 0.68, 0.28 * plateArch);
        animGroup.add(buckleHost);

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.2));
        buckleHost.add(markNamedPart(makeMesh('shell_strap_buckle', buckleGeo, matBrass)));
        buckleGeo.dispose();

        const pinGeo = makeRoundedBox(0.036 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.0);
        const pinMesh = makeMesh('shell_strap_pin', pinGeo, matBrass);
        pinMesh.position.set(0, 0.007 * S, 0);
        buckleHost.add(pinMesh);
        pinGeo.dispose();

        const keeperGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.038 * S, 0.003 * S, 1, 2.1);
        const keeperMesh = makeMesh('shell_strap_keeper', keeperGeo, matLeather);
        keeperMesh.position.set(0.032 * S, -0.002 * S, 0);
        buckleHost.add(keeperMesh);
        keeperGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (const [ri, rx, rz] of [
            [1, 0.125 * S, -0.088 * S],
            [2, 0.095 * S, -0.064 * S],
            [3, -0.132 * S, 0.122 * S],
            [4, 0.118 * S, 0.105 * S]
        ]) {
            const rv = makeMesh(`shell_rivet_${ri}`, rivetGeo, matBrass);
            rv.position.set(rx, evalShellTopY(rx, rz) + 0.019 * S, rz);
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        const tx = -0.138 * S;
        const tz = 0.138 * S;
        const ty = Math.max(0.024 * S, evalShellTopY(tx, tz) + 0.014 * S);
        const tagHost = makeGroup('shell_tag_host');
        tagHost.position.set(tx, ty, tz);
        tagHost.rotation.set(0.32 * plateArch, -0.58, 0.34 * plateArch);
        animGroup.add(tagHost);

        const ringGeo = new THREE.TorusGeometry(0.011 * S, 0.003 * S, 6, 12);
        const ringMesh = makeMesh('shell_tag_ring', ringGeo, matBrass);
        ringMesh.position.set(0.026 * S, 0.005 * S, -0.024 * S);
        ringMesh.rotation.x = Math.PI * 0.5;
        tagHost.add(ringMesh);
        ringGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagD, L.tagH, 0.003 * S, 1, 2.2));
        const tagMesh = makeMesh('shell_harvest_tag', tagGeo, matTagPaper);
        tagHost.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('shell_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.84], {
            face: '+y',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: tagHost
        });
    }

    addSocket('pickup_center', animGroup, [0, L.domeH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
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