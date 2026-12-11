// Asset: chitin_carapace_piece | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Layered 3-tergite insectoid chitin carapace drop with fibrous ventral lining, dorsal keel, defensive spines, bioluminescent ichor veins, and collector strap + specimen tag.

export const meta = {
    id: 'chitin_carapace_piece',
    name: 'Chitin Carapace Piece',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material'],
    sceneTags: ['chitin', 'carapace', 'shell', 'insect', 'monster_drop', 'crafting', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        species: { type: 'select', group: 'style', default: 'scarab_obsidian', options: ['scarab_obsidian', 'emerald_mantis', 'amber_stag', 'abyssal_crawler'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateArch: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.06 },
        hasSpines: { type: 'boolean', group: 'structure', default: true },
        hasHunterStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Scarab Plate', values: { species: 'scarab_obsidian', accentColor: '', plateArch: 1.0, hasSpines: true, hasHunterStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Shed Stag Shard', values: { species: 'amber_stag', accentColor: '', plateArch: 0.78, hasSpines: false, hasHunterStrap: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Alpha Mantis Crest', values: { species: 'emerald_mantis', accentColor: '', plateArch: 1.24, hasSpines: true, hasHunterStrap: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Abyssal Bioluminescent', values: { species: 'abyssal_crawler', accentColor: '#00E5FF', plateArch: 1.06, hasSpines: true, hasHunterStrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raw Amber Trophy', values: { species: 'amber_stag', accentColor: '#FF9E2C', plateArch: 1.14, hasSpines: true, hasHunterStrap: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['beetle_mandible_dagger', 'amber_resin_vial', 'chitin_buckler_shield', 'giant_stag_beetle_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeLoftSurface, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const species = pick(options.species, ['scarab_obsidian', 'emerald_mantis', 'amber_stag', 'abyssal_crawler'], 'scarab_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateArch = clamp(options.plateArch, 0.78, 1.28, 1.0);
    const hasSpines = options.hasSpines !== undefined ? Boolean(options.hasSpines) : true;
    const hasHunterStrap = options.hasHunterStrap !== undefined ? Boolean(options.hasHunterStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ species, accentColor, plateArch, hasSpines, hasHunterStrap, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: species === 'abyssal_crawler' ? 'epic' : 'rare'
    });

    const PALETTES = {
        scarab_obsidian: { shell: '#3B3452', trim: '#252036', inner: '#9E8570', horn: '#D8C7A8', glow: '#38E8C8', leather: '#5A3A22', brass: '#D4A24C', grade: 'CLASS-A' },
        emerald_mantis: { shell: '#2E6F4E', trim: '#1D4733', inner: '#B3A182', horn: '#DFD2B5', glow: '#7CFF5B', leather: '#52341E', brass: '#D4A24C', grade: 'CLASS-S' },
        amber_stag: { shell: '#8A4522', trim: '#542611', inner: '#C49F78', horn: '#E6D6B8', glow: '#FF9E2C', leather: '#4B2E1A', brass: '#C99742', grade: 'CLASS-B' },
        abyssal_crawler: { shell: '#243C5A', trim: '#15253A', inner: '#7D8B99', horn: '#C5D2DC', glow: '#00E5FF', leather: '#3A3240', brass: '#B8C4D0', grade: 'ABYSS-X' }
    };
    const pal = PALETTES[species] || PALETTES.scarab_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plateArch,
        hasSpines,
        hasHunterStrap,
        shellLen: 0.48 * S,
        shellHalfW: 0.205 * S,
        domeH: 0.145 * S * plateArch,
        wallThick: 0.024 * S,
        stepY: 0.014 * S,
        keelH: 0.032 * S * plateArch,
        rIchorCore: 0.026 * S,
        rTubercle: 0.011 * S
    });

    const matShell = makeMat('mat_chitin_plate', 'primary_surface', {
        color: pal.shell, roughness: 0.24, metalness: 0.16, hdrMetalness: 0.34,
        clearcoat: 0.58, clearcoatRoughness: 0.18,
        microKind: 'scales', normalScale: 0.45, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_chitin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.12, hdrMetalness: 0.24,
        microKind: 'scales', normalScale: 0.55, aoMode: 'warm'
    });
    const matInner = makeMat('mat_chitin_inner', 'organic_skin', {
        color: pal.inner, roughness: 0.82, metalness: 0.0,
        microKind: 'hide_wrinkle', normalScale: 0.50, aoMode: 'warm'
    });
    const matHorn = makeMat('mat_chitin_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.52, metalness: 0.04,
        microKind: 'horn_bone', normalScale: 0.42, aoMode: 'warm'
    });
    const matLeather = makeMat('mat_hunter_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02,
        microKind: 'leather', normalScale: 0.48, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIchor = makeMat('mat_ichor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_specimen_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EFE3C8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.36, w * 0.16, h * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.5, h * 0.50);
        ctx.stroke();
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CHITIN', w * 0.5, h * 0.70, w * 0.78);
        ctx.font = 'bold 22px monospace';
        ctx.fillStyle = '#8A4522';
        ctx.fillText(pal.grade, w * 0.5, h * 0.86, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.species] || PALETTES.scarab_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chitin_plate) matByName.mat_chitin_plate.color.set(p.shell);
        if (matByName.mat_chitin_trim) matByName.mat_chitin_trim.color.set(p.trim);
        if (matByName.mat_chitin_inner) matByName.mat_chitin_inner.color.set(p.inner);
        if (matByName.mat_chitin_horn) matByName.mat_chitin_horn.color.set(p.horn);
        if (matByName.mat_hunter_leather) matByName.mat_hunter_leather.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_ichor_glow) {
            matByName.mat_ichor_glow.color.set(g);
            setDayEmissive(matByName.mat_ichor_glow, g, 0.28);
            setNightEmissive(matByName.mat_ichor_glow, g, 1.45);
        }
    });

    // Helper: arched chitin cross-section (14-point closed crescent in XY plane)
    const makeArchProfile = (halfW, archH, thick) => {
        const pts = [];
        const steps = 6;
        for (let i = 0; i <= steps; i++) {
            const t = (i / steps) * 2 - 1;
            const dome = (1 - t * t) * Math.sqrt(Math.max(0.15, 1 - 0.22 * t * t));
            pts.push([t * halfW, archH * dome]);
        }
        for (let i = steps; i >= 0; i--) {
            const t = (i / steps) * 2 - 1;
            const dome = (1 - t * t) * Math.sqrt(Math.max(0.15, 1 - 0.22 * t * t));
            const innerW = Math.max(0.01 * S, halfW - thick * 0.55);
            pts.push([t * innerW, archH * dome - thick * (0.86 + 0.14 * (1 - t * t))]);
        }
        return pts;
    };

    const evalCarapaceCrownY = (z) => {
        const u = clamp((z + L.shellLen * 0.5) / L.shellLen, 0, 1, 0.5);
        const longitudinalArch = Math.sin(u * Math.PI * 0.86 + 0.14 * Math.PI);
        return L.wallThick * 0.9 + L.domeH * longitudinalArch;
    };

    const evalCarapaceHalfW = (z) => {
        const u = clamp((z + L.shellLen * 0.5) / L.shellLen, 0, 1, 0.5);
        const bulge = Math.sin(Math.pow(u, 0.85) * Math.PI * 0.88 + 0.10 * Math.PI);
        return L.shellHalfW * (0.48 + 0.52 * bulge);
    };

    // 1. Primary Mass: Three Overlapping Curved Tergite Plates (Rear -> Mid -> Front)
    const buildTergitePlate = (name, zStart, zEnd, yLift, widthMul, asymSkewX) => {
        const path = [];
        const stations = [];
        const segs = 5;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const z = zStart + (zEnd - zStart) * t;
            const hw = evalCarapaceHalfW(z) * widthMul;
            const archH = (evalCarapaceCrownY(z) - L.wallThick * 0.8) * (0.86 + 0.14 * Math.sin(t * Math.PI));
            const baseLift = yLift + (1 - t) * 0.006 * S;
            path.push([asymSkewX * (1 - t), baseLift, z]);
            stations.push({ t, profile: makeArchProfile(hw, archH, L.wallThick), scaleX: 1, scaleY: 1 });
        }
        const geo = bakeConvexEdgeHighlight(makeLoftSurface(path, stations, {
            tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }));
        const mesh = markNamedPart(makeMesh(name, geo, matShell));
        animGroup.add(mesh);
        geo.dispose();
        return mesh;
    };

    // Rear broken plate (lowest tier, subtle asymmetric fracture offset)
    buildTergitePlate('carapace_plate_rear', -L.shellLen * 0.48, -L.shellLen * 0.06, 0.0, 0.93, -0.008 * S);
    // Mid crown plate (stepped cleanly above rear overlap)
    buildTergitePlate('carapace_plate_mid', -L.shellLen * 0.14, L.shellLen * 0.24, L.stepY, 1.0, 0.0);
    // Front armored shield plate (highest tier at overlap)
    buildTergitePlate('carapace_plate_front', L.shellLen * 0.16, L.shellLen * 0.50, L.stepY * 1.9, 0.94, 0.004 * S);

    // 2. Inner Fibrous Ventral Lining (visible along fractured rear & underside)
    const liningPath = [];
    const liningStations = [];
    for (let i = 0; i <= 5; i++) {
        const t = i / 5;
        const z = -L.shellLen * 0.44 + t * L.shellLen * 0.88;
        const hw = evalCarapaceHalfW(z) * 0.80;
        const archH = Math.max(0.025 * S, (evalCarapaceCrownY(z) - L.wallThick * 1.65) * 0.78);
        liningPath.push([0, 0.004 * S, z]);
        liningStations.push({ t, profile: makeArchProfile(hw, archH, L.wallThick * 0.72), scaleX: 1, scaleY: 1 });
    }
    const liningGeo = makeLoftSurface(liningPath, liningStations, {
        tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('carapace_inner_lining', liningGeo, matInner)));
    liningGeo.dispose();

    // 3. Secondary Mass: Dorsal Keel Crest & Segmented Spine Nodes
    const keelPts = [];
    const keelRads = [];
    for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const z = -L.shellLen * 0.40 + t * L.shellLen * 0.84;
        const stepBonus = z > L.shellLen * 0.16 ? L.stepY * 1.9 : (z > -L.shellLen * 0.14 ? L.stepY : 0);
        const y = evalCarapaceCrownY(z) + stepBonus - 0.008 * S;
        keelPts.push([0, y, z]);
        keelRads.push(L.keelH * (0.48 + 0.52 * Math.sin(t * Math.PI)));
    }
    const keelGeo = bakeConvexEdgeHighlight(makeTaperedTube(keelPts, keelRads, 12, 8, {
        profile: 'd_trim', aspect: 1.35, ridge: 0.35, normalHint: [0, 1, 0]
    }));
    animGroup.add(markNamedPart(makeMesh('carapace_dorsal_keel', keelGeo, matTrim)));
    keelGeo.dispose();

    for (const [idx, zFrac, yBoost, sMul] of [
        [1, -0.26, 0.0, 0.85],
        [2, 0.05, L.stepY, 1.08],
        [3, 0.32, L.stepY * 1.9, 0.92]
    ]) {
        const zPos = L.shellLen * zFrac;
        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S * sMul, 0.030 * S * sMul, 0.058 * S * sMul, 0.008 * S, 2, 2.3, 0.78));
        const nodeMesh = makeMesh(`carapace_keel_node_${idx}`, nodeGeo, matTrim);
        nodeMesh.position.set(0, evalCarapaceCrownY(zPos) + yBoost + 0.012 * S, zPos);
        nodeMesh.rotation.x = -0.14 * (idx - 2);
        animGroup.add(nodeMesh);
        nodeGeo.dispose();
    }

    // 4. Rolled Lateral Armored Rim Bevels (Left & Right)
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const rimPts = [];
        for (let i = 0; i <= 6; i++) {
            const t = i / 6;
            const z = -L.shellLen * 0.44 + t * L.shellLen * 0.88;
            const hw = evalCarapaceHalfW(z) * 0.94;
            const y = 0.014 * S + (t > 0.35 ? L.stepY * 0.65 : 0);
            rimPts.push([sgn * hw, y, z]);
        }
        const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.015 * S, 12, 7, { profile: 'round' }));
        animGroup.add(makeMesh(`carapace_rim_${sideTag}`, rimGeo, matTrim));
        rimGeo.dispose();
    }

    // 5. Asymmetric Broken Rear Fracture Shards (Hero Back-3/4 Silhouette)
    for (const [idx, xFrac, zFrac, wMul, hMul, rotY, rotX] of [
        [1, -0.52, -0.49, 1.0, 0.9, -0.28, 0.22],
        [2, -0.18, -0.51, 1.2, 1.0, -0.12, 0.16],
        [3, 0.34, -0.48, 0.9, 0.85, 0.24, 0.20]
    ]) {
        const shardRaw = makeRoundedBox(0.052 * S * wMul, 0.022 * S * hMul, 0.068 * S, 0.004 * S, 1, 2.1, 0.65);
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw));
        const shard = makeMesh(`carapace_fracture_tooth_${idx}`, shardGeo, idx === 2 ? matInner : matTrim);
        const zPos = L.shellLen * zFrac;
        const hw = evalCarapaceHalfW(zPos);
        shard.position.set(xFrac * hw, 0.026 * S + (1 - Math.abs(xFrac)) * L.domeH * 0.36, zPos);
        shard.rotation.set(rotX, rotY, xFrac * 0.35);
        animGroup.add(shard);
        shardGeo.dispose();
    }

    // 6. Bioluminescent Inter-Segmental Ichor Veins & Energy Core Pivot
    for (const [vIdx, zSeam, yBoost] of [
        [1, -L.shellLen * 0.11, L.stepY * 0.65],
        [2, L.shellLen * 0.19, L.stepY * 1.55]
    ]) {
        const veinPts = [];
        const hw = evalCarapaceHalfW(zSeam) * 0.82;
        for (let i = 0; i <= 6; i++) {
            const t = (i / 6) * 2 - 1;
            const x = t * hw;
            const y = (evalCarapaceCrownY(zSeam) - L.wallThick * 0.2) * (1 - t * t * 0.82) + yBoost + 0.008 * S;
            veinPts.push([x, y, zSeam]);
        }
        const veinGeo = makeTaperedTube(veinPts, [0.003 * S, 0.007 * S, 0.008 * S, 0.007 * S, 0.003 * S], 12, 6, { profile: 'round' });
        animGroup.add(makeMesh(`carapace_vein_${vIdx}`, veinGeo, matIchor, false));
        veinGeo.dispose();
    }

    const coreY = evalCarapaceCrownY(0.02 * S) + L.stepY + 0.016 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0.02 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.85 }
    });
    const coreRaw = makeSmoothBlob(L.rIchorCore, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.2, scaleX: 0.85, scaleY: 0.68, scaleZ: 1.35, seed: 19 });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw));
    corePivot.add(markNamedPart(makeMesh('carapace_ichor_core', coreGeo, matIchor, false)));
    coreGeo.dispose();

    // 7. Tertiary Organic Surface Tubercles & Exposed Rear Ichor Droplets
    const tubGeo = new THREE.SphereGeometry(L.rTubercle, 8, 6);
    for (const [ti, tx, tz, tScale, yBoost] of [
        [1, 0.56, 0.28, 1.0, L.stepY * 1.9],
        [2, -0.54, 0.26, 0.92, L.stepY * 1.9],
        [3, 0.64, -0.02, 1.10, L.stepY],
        [4, -0.60, -0.22, 0.88, 0.0]
    ]) {
        const zPos = L.shellLen * tz;
        const hw = evalCarapaceHalfW(zPos);
        const xPos = tx * hw;
        const t = clamp(xPos / Math.max(0.01, hw), -0.95, 0.95, 0);
        const yPos = evalCarapaceCrownY(zPos) * (1 - t * t * 0.82) + yBoost;
        const tub = makeMesh(`carapace_tubercle_${ti}`, tubGeo, matTrim);
        tub.position.set(xPos, yPos, zPos);
        tub.scale.set(tScale, tScale * 0.72, tScale * 1.15);
        animGroup.add(tub);
    }
    tubGeo.dispose();

    const dropGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [di, dx, dz, ds] of [
        [1, -0.045, -0.42, 1.0],
        [2, 0.032, -0.44, 0.78]
    ]) {
        const drop = makeMesh(`carapace_ichor_drop_${di}`, dropGeo, matIchor, false);
        drop.position.set(dx * S, 0.022 * S, L.shellLen * dz);
        drop.scale.set(ds * 1.2, ds * 0.62, ds * 1.1);
        animGroup.add(drop);
    }
    dropGeo.dispose();

    // 8. Structure Knob A: Curved Defensive Lateral Spines & Anterior Horn Spur
    if (hasSpines) {
        const spineDefs = [
            { tag: 'front', zFrac: 0.34, yBoost: L.stepY * 1.9, len: 0.095 * S, rBase: 0.017 * S },
            { tag: 'mid', zFrac: 0.06, yBoost: L.stepY, len: 0.112 * S, rBase: 0.019 * S },
            { tag: 'rear', zFrac: -0.24, yBoost: 0.0, len: 0.088 * S, rBase: 0.016 * S }
        ];
        for (const sd of spineDefs) {
            const zPos = L.shellLen * sd.zFrac;
            const hw = evalCarapaceHalfW(zPos);
            for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
                const jitter = (rand() - 0.5) * 0.006 * S;
                const baseX = sgn * hw * 0.82;
                const baseY = 0.030 * S + sd.yBoost;
                const spinePts = [
                    [baseX - sgn * 0.012 * S, baseY, zPos],
                    [baseX + sgn * sd.len * 0.56, baseY + sd.len * 0.24 + jitter, zPos - sd.len * 0.22],
                    [baseX + sgn * sd.len * 0.96, baseY + sd.len * 0.52 + jitter, zPos - sd.len * 0.56]
                ];
                const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [sd.rBase, sd.rBase * 0.55, 0.002 * S], 8, 7, { profile: 'round' }));
                animGroup.add(makeMesh(`carapace_spine_${sd.tag}_${sideTag}`, spineGeo, matHorn));
                spineGeo.dispose();
            }
        }
        const prowZ = L.shellLen * 0.44;
        const prowY = evalCarapaceCrownY(prowZ) + L.stepY * 1.9 - 0.010 * S;
        const prowPts = [
            [0, prowY - 0.008 * S, prowZ - 0.015 * S],
            [0, prowY + 0.018 * S, prowZ + 0.048 * S],
            [0, prowY + 0.056 * S, prowZ + 0.082 * S]
        ];
        const prowGeo = bakeConvexEdgeHighlight(makeTaperedTube(prowPts, [0.020 * S, 0.012 * S, 0.0025 * S], 8, 7, { profile: 'round' }));
        animGroup.add(markNamedPart(makeMesh('carapace_prow_horn', prowGeo, matHorn)));
        prowGeo.dispose();
    }

    // 9. Structure Knob B: Hunter's Leather Binding Strap, Brass Buckle & Specimen Tag
    if (hasHunterStrap) {
        const zStrap = L.shellLen * 0.14;
        const hwStrap = evalCarapaceHalfW(zStrap) * 1.03;
        const strapPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (i / 10) * Math.PI;
            const x = Math.cos(ang) * hwStrap;
            const sinA = Math.sin(ang);
            const y = 0.014 * S + (evalCarapaceCrownY(zStrap) + L.stepY * 1.55) * Math.pow(sinA, 0.88);
            strapPts.push([x, y, zStrap + (sinA - 0.5) * 0.012 * S]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 16, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] });
        animGroup.add(markNamedPart(makeMesh('carapace_hunter_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        // Ventral tie bar connecting the strap cleanly underneath
        const tieGeo = makeRoundedBox(hwStrap * 1.94, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.2);
        const tieMesh = makeMesh('carapace_strap_underbar', tieGeo, matLeather);
        tieMesh.position.set(0, 0.012 * S, zStrap);
        animGroup.add(tieMesh);
        tieGeo.dispose();

        // Asymmetric brass buckle perched on upper-left flank
        const bAng = Math.PI * 0.28;
        const bX = Math.cos(bAng) * hwStrap * 0.99;
        const bY = 0.014 * S + (evalCarapaceCrownY(zStrap) + L.stepY * 1.55) * Math.pow(Math.sin(bAng), 0.88) + 0.008 * S;
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.052 * S, 0.004 * S, 2, 2.5));
        const buckle = markNamedPart(makeMesh('carapace_strap_buckle', buckleGeo, matBrass));
        buckle.position.set(bX, bY, zStrap + 0.004 * S);
        buckle.rotation.set(0, 0.08, -0.58);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (const [ri, rz] of [[1, -0.014 * S], [2, 0.014 * S]]) {
            const riv = makeMesh(`carapace_buckle_rivet_${ri}`, rivetGeo, matBrass);
            riv.position.set(bX + 0.005 * S, bY + 0.007 * S, zStrap + 0.004 * S + rz);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        // Parchment specimen tag resting flush beside the buckle on the right-front side
        const tagHostGeo = makeRoundedBox(0.072 * S, 0.010 * S, 0.092 * S, 0.003 * S, 1, 2.2);
        const tagMesh = markNamedPart(makeMesh('carapace_specimen_tag', tagHostGeo, matHorn));
        tagMesh.position.set(hwStrap * 0.82, 0.036 * S, zStrap + 0.058 * S);
        tagMesh.rotation.set(0.18, 0.36, -0.62);
        animGroup.add(tagMesh);
        tagHostGeo.dispose();

        mountSurfaceDecal('carapace_specimen_decal', tagMesh, matTagDecal, [0.062 * S, 0.082 * S], {
            face: '+y', shape: 'rect', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: tagMesh
        });
    }

    addSocket('pickup_center', animGroup, [0, L.domeH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_carapace_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}