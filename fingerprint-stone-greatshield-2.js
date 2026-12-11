// Asset: fingerprint_stone_greatshield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Monolithic carved stone greatshield with 3D fingerprint whorl relief, ember core, iron bindings, and full rear arm harness.

export const meta = {
    id: 'fingerprint_stone_greatshield',
    name: 'Fingerprint Stone Greatshield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'heavy_guard', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'greatshield', 'stone', 'fingerprint', 'relic', 'dwarf_veteran', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        stoneFinish: { type: 'select', group: 'style', default: 'basalt_ember', options: ['basalt_ember', 'weathered_granite', 'obsidian_frenzied'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.38, min: 1.12, max: 1.62, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.76, min: 0.62, max: 0.90, step: 0.06 },
        hasIronBindings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Basalt Ember Monolith',
            values: { stoneFinish: 'basalt_ember', accentColor: '', shieldHeight: 1.38, shieldWidth: 0.76, hasIronBindings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Carved Tomb Buckler-Slab',
            values: { stoneFinish: 'weathered_granite', accentColor: '', shieldHeight: 1.14, shieldWidth: 0.64, hasIronBindings: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Colossal Bastion Slab',
            values: { stoneFinish: 'basalt_ember', accentColor: '', shieldHeight: 1.60, shieldWidth: 0.88, hasIronBindings: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Frenzied Obsidian Vigil',
            values: { stoneFinish: 'obsidian_frenzied', accentColor: '#FF9E2C', shieldHeight: 1.42, shieldWidth: 0.78, hasIronBindings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unbound Granite Stele',
            values: { stoneFinish: 'weathered_granite', accentColor: '#FF6B2B', shieldHeight: 1.30, shieldWidth: 0.86, hasIronBindings: false, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['obsidian_war_maul', 'heavy_plate_paladin', 'carved_rune_pillar', 'ironbound_relic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const stoneFinish = pick(options.stoneFinish, ['basalt_ember', 'weathered_granite', 'obsidian_frenzied'], 'basalt_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 1.12, 1.62, 1.38);
    const shieldWidth = clamp(options.shieldWidth, 0.62, 0.90, 0.76);
    const hasIronBindings = options.hasIronBindings !== undefined ? Boolean(options.hasIronBindings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ stoneFinish, accentColor, shieldHeight, shieldWidth, hasIronBindings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: stoneFinish === 'obsidian_frenzied' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        basalt_ember: {
            stoneMain: '#4F555E', stoneCarved: '#666D78', stoneDark: '#383D45',
            iron: '#3A414A', brass: '#C49342', leather: '#5A3A22', ember: '#FF9E2C'
        },
        weathered_granite: {
            stoneMain: '#777E88', stoneCarved: '#8E96A0', stoneDark: '#525862',
            iron: '#454C56', brass: '#B88C46', leather: '#644228', ember: '#FF7A24'
        },
        obsidian_frenzied: {
            stoneMain: '#343842', stoneCarved: '#4A4F5C', stoneDark: '#23262E',
            iron: '#2C313A', brass: '#D4A24C', leather: '#472D1C', ember: '#FFAE34'
        }
    };
    const pal = PALETTES[stoneFinish] || PALETTES.basalt_ember;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        h: shieldHeight * S,
        w: shieldWidth * S,
        halfH: shieldHeight * 0.5 * S,
        halfW: shieldWidth * 0.5 * S,
        centerY: 0.04 * S,
        slabThick: 0.112 * S,
        slabCenterZ: 0.138 * S,
        slabBackZ: (0.138 - 0.056) * S,
        slabFrontZ: (0.138 + 0.056) * S,
        tabletThick: 0.024 * S,
        tabletFrontZ: (0.138 + 0.056 + 0.018) * S,
        gripLen: 0.25 * S,
        rGrip: 0.024 * S,
        armPadX: -0.145 * S,
        rRivet: 0.014 * S,
        rCore: 0.044 * S,
        rShackle: 0.036 * S,
        hasIronBindings
    });

    const matStoneMain = makeMat('mat_shield_stone_main', 'stone_mineral', {
        color: pal.stoneMain, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneCarved = makeMat('mat_shield_stone_carved', 'stone_mineral', {
        color: pal.stoneCarved, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_shield_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.03,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_shield_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matEmber = makeMat('mat_shield_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.15,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.stoneFinish] || PALETTES.basalt_ember;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_shield_stone_main) matByName.mat_shield_stone_main.color.set(p.stoneMain);
        if (matByName.mat_shield_stone_carved) matByName.mat_shield_stone_carved.color.set(p.stoneCarved);
        if (matByName.mat_shield_stone_dark) matByName.mat_shield_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_ember) {
            matByName.mat_shield_ember.color.set(eHex);
            setDayEmissive(matByName.mat_shield_ember, eHex, 0.32);
            setNightEmissive(matByName.mat_shield_ember, eHex, 1.55);
        }
        if (matByName.mat_shield_fp_decal) {
            setDayEmissive(matByName.mat_shield_fp_decal, eHex, 0.08);
            setNightEmissive(matByName.mat_shield_fp_decal, eHex, 0.65);
        }
    });

    // Layer 1: Primary Asymmetric Monolithic Stone Slab
    const hw = L.halfW;
    const hh = L.halfH;
    const slabPts = [
        [-hw * 0.72, -hh],
        [hw * 0.74, -hh * 0.98],
        [hw * 0.90, -hh * 0.62],
        [hw * 0.98, -hh * 0.12],
        [hw * 1.00, hh * 0.42],
        [hw * 0.88, hh * 0.86],
        [hw * 0.42, hh * 1.00],
        [-hw * 0.14, hh * 0.96],
        [-hw * 0.44, hh * 0.86],
        [-hw * 0.84, hh * 0.82],
        [-hw * 0.98, hh * 0.38],
        [-hw * 0.92, -hh * 0.08],
        [-hw * 0.96, -hh * 0.24],
        [-hw * 0.88, -hh * 0.64]
    ];
    const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, L.slabThick, 0.022 * S, {
        axis: 'z', cornerRadius: 0.028 * S, bevelSegments: 2
    }), 0.14);
    const slabMesh = markNamedPart(makeMesh('shield_stone_slab', slabGeo, matStoneMain));
    slabMesh.position.set(0, L.centerY, L.slabCenterZ);
    animGroup.add(slabMesh);
    slabGeo.dispose();

    // Layer 2: Stepped Carved Front Tablet + Crown/Base Plinths
    const tabletPts = [
        [-hw * 0.56, -hh * 0.82],
        [hw * 0.58, -hh * 0.80],
        [hw * 0.76, -hh * 0.48],
        [hw * 0.80, hh * 0.36],
        [hw * 0.66, hh * 0.72],
        [hw * 0.24, hh * 0.82],
        [-hw * 0.26, hh * 0.79],
        [-hw * 0.68, hh * 0.66],
        [-hw * 0.78, hh * 0.28],
        [-hw * 0.74, -hh * 0.50]
    ];
    const tabletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabletPts, L.tabletThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    }), 0.13);
    const frontTablet = markNamedPart(makeMesh('shield_front_tablet', tabletGeo, matStoneCarved));
    frontTablet.position.set(0, L.centerY, L.slabFrontZ + 0.006 * S);
    animGroup.add(frontTablet);
    tabletGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.52, 0.085 * S, L.slabThick * 0.84, 0.018 * S, 2, 2.35));
    const crownCap = markNamedPart(makeMesh('shield_crown_capstone', crownGeo, matStoneDark));
    crownCap.position.set(0.06 * S, L.centerY + hh - 0.015 * S, L.slabCenterZ);
    crownCap.rotation.z = -0.04;
    animGroup.add(crownCap);
    crownGeo.dispose();

    const baseSpikePts = [
        [-hw * 0.46, 0.045 * S], [hw * 0.46, 0.045 * S],
        [hw * 0.28, -0.055 * S], [0, -0.085 * S], [-hw * 0.28, -0.055 * S]
    ];
    const baseSpikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(baseSpikePts, L.slabThick * 0.76, 0.014 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.14);
    const baseSpike = markNamedPart(makeMesh('shield_base_ram', baseSpikeGeo, matStoneDark));
    baseSpike.position.set(0, L.centerY - hh + 0.012 * S, L.slabCenterZ);
    animGroup.add(baseSpike);
    baseSpikeGeo.dispose();

    // 512px Procedural Fingerprint Whorl Relief Decal on +Z Tablet
    const fpDecalMat = makeCanvasDecal('mat_shield_fp_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.51;
        const cy = h * 0.46;

        // Subtle charred vignette inside the tablet
        const grad = ctx2d.createRadialGradient(cx, cy, w * 0.06, cx, cy, w * 0.48);
        grad.addColorStop(0, 'rgba(20, 16, 14, 0.52)');
        grad.addColorStop(0.65, 'rgba(24, 22, 26, 0.26)');
        grad.addColorStop(1, 'rgba(24, 22, 26, 0.0)');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        // Concentric asymmetric fingerprint whorl ridges
        ctx2d.lineCap = 'round';
        for (let ring = 1; ring <= 13; ring++) {
            const rx = w * (0.042 + ring * 0.031);
            const ry = h * (0.054 + ring * 0.035);
            const isEmberRing = ring === 2 || ring === 5 || ring === 8;
            ctx2d.strokeStyle = isEmberRing ? emberHex : '#1E2128';
            ctx2d.lineWidth = isEmberRing ? 5.5 : 8.5;
            ctx2d.globalAlpha = isEmberRing ? 0.72 : 0.78;

            const segs = ring < 4 ? 1 : 2 + (ring % 2);
            for (let s = 0; s < segs; s++) {
                const aStart = (s / segs) * Math.PI * 2 + ring * 0.55;
                const aEnd = aStart + (Math.PI * 2 / segs) * (ring < 4 ? 0.86 : 0.72);
                ctx2d.beginPath();
                const steps = 28;
                for (let k = 0; k <= steps; k++) {
                    const a = aStart + (aEnd - aStart) * (k / steps);
                    const warp = 1 + 0.055 * Math.sin(a * 3 + ring * 0.7) + 0.03 * Math.cos(a * 2 - ring);
                    const px = cx + Math.cos(a) * rx * warp;
                    const py = cy + Math.sin(a) * ry * warp + (ring > 7 ? Math.max(0, Math.sin(a)) * h * 0.03 : 0);
                    if (px < w * 0.06 || px > w * 0.94 || py < h * 0.05 || py > h * 0.95) continue;
                    if (k === 0) ctx2d.moveTo(px, py);
                    else ctx2d.lineTo(px, py);
                }
                ctx2d.stroke();
            }
        }

        // Scorched radial fracture lines
        ctx2d.globalAlpha = 0.82;
        ctx2d.strokeStyle = '#181A20';
        ctx2d.lineWidth = 6;
        const cracks = [
            [[0.50, 0.46], [0.64, 0.34], [0.80, 0.24]],
            [[0.50, 0.46], [0.34, 0.58], [0.18, 0.72]],
            [[0.50, 0.46], [0.56, 0.66], [0.68, 0.84]],
            [[0.50, 0.46], [0.36, 0.30], [0.24, 0.14]]
        ];
        for (const pts of cracks) {
            ctx2d.beginPath();
            pts.forEach(([ux, uy], idx) => {
                if (idx === 0) ctx2d.moveTo(ux * w, uy * h);
                else ctx2d.lineTo(ux * w, uy * h);
            });
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, roughness: 0.78, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.08,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });
    mountSurfaceDecal('shield_fingerprint_decal', frontTablet, fpDecalMat, [L.w * 0.72, L.h * 0.70], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Sculpted 3D Physical Fingerprint Ridge Arcs (+Z Face Depth)
    const whorlCenterY = L.centerY + 0.04 * S;
    const ridgeSpecs = [
        { rx: L.w * 0.14, ry: L.h * 0.12, a0: -0.4, a1: 3.5, r: 0.011 * S },
        { rx: L.w * 0.23, ry: L.h * 0.20, a0: 0.3, a1: 4.1, r: 0.012 * S },
        { rx: L.w * 0.31, ry: L.h * 0.28, a0: -2.2, a1: 1.2, r: 0.013 * S },
        { rx: L.w * 0.30, ry: L.h * 0.27, a0: 1.9, a1: 3.8, r: 0.011 * S },
        { rx: L.w * 0.21, ry: L.h * 0.34, a0: 4.1, a1: 5.7, r: 0.011 * S }
    ];
    for (const [idx, rs] of ridgeSpecs.entries()) {
        const pts = [];
        for (let k = 0; k <= 10; k++) {
            const a = rs.a0 + (rs.a1 - rs.a0) * (k / 10);
            const px = Math.cos(a) * rs.rx;
            const py = whorlCenterY + Math.sin(a) * rs.ry;
            pts.push([px, py, L.tabletFrontZ + 0.004 * S]);
        }
        const rGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [rs.r * 0.55, rs.r, rs.r * 0.55], 12, 6, {
            profile: 'd_trim', normalHint: [0, 0, 1]
        }), 0.10);
        animGroup.add(makeMesh(`shield_fp_ridge_${idx + 1}`, rGeo, idx % 2 === 0 ? matStoneDark : matStoneCarved));
        rGeo.dispose();
    }

    // Layer 3: Central Energy Core (core_pivot) + Glowing Frenzied Fracture Veins
    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.013 * S, 8, 16);
    const coreBezel = markNamedPart(makeMesh('shield_core_bezel', bezelGeo, matIron));
    coreBezel.position.set(0, whorlCenterY, L.tabletFrontZ + 0.008 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, whorlCenterY, L.tabletFrontZ + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    gemGeo.scale(0.88, 1.18, 0.52);
    corePivot.add(makeMesh('shield_ember_core', gemGeo, matEmber, false));
    gemGeo.dispose();

    // Two localized glowing fracture veins radiating from core_pivot
    const veinPaths = [
        [[0.025 * S, whorlCenterY + 0.02 * S, L.tabletFrontZ + 0.002 * S], [L.w * 0.14, whorlCenterY + L.h * 0.09, L.tabletFrontZ + 0.002 * S], [L.w * 0.24, whorlCenterY + L.h * 0.17, L.tabletFrontZ + 0.001 * S]],
        [[-0.025 * S, whorlCenterY - 0.02 * S, L.tabletFrontZ + 0.002 * S], [-L.w * 0.15, whorlCenterY - L.h * 0.10, L.tabletFrontZ + 0.002 * S], [-L.w * 0.25, whorlCenterY - L.h * 0.19, L.tabletFrontZ + 0.001 * S]]
    ];
    for (const [idx, vp] of veinPaths.entries()) {
        const vGeo = makeTaperedTube(vp, [0.010 * S, 0.007 * S, 0.003 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
        animGroup.add(makeMesh(`shield_ember_vein_${idx + 1}`, vGeo, matEmber, false));
        vGeo.dispose();
    }

    // Layer 4: Forged Iron Bindings, Corner Clasps & Side Shackles (Structure Knob)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    if (L.hasIronBindings) {
        const bandYList = [L.centerY + hh * 0.52, L.centerY - hh * 0.50];
        for (const [bIdx, by] of bandYList.entries()) {
            const bandW = bIdx === 0 ? L.w * 0.99 : L.w * 0.91;
            const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandW + 0.024 * S, 0.072 * S, L.slabThick + 0.048 * S, 0.014 * S, 2, 2.45));
            const band = markNamedPart(makeMesh(`shield_iron_band_${bIdx + 1}`, bandGeo, matIron));
            band.position.set(0, by, L.slabCenterZ + 0.006 * S);
            animGroup.add(band);
            bandGeo.dispose();

            for (const sx of [-1, 1]) {
                const rivF = makeMesh(`band_rivet_f_${bIdx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
                rivF.position.set(sx * (bandW * 0.38), by, L.slabFrontZ + 0.032 * S);
                animGroup.add(rivF);
                const rivB = makeMesh(`band_rivet_b_${bIdx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
                rivB.position.set(sx * (bandW * 0.38), by, L.slabBackZ - 0.018 * S);
                animGroup.add(rivB);
            }
        }

        // Four chunky forged iron corner reinforcement clasps
        const corners = [
            { tag: 'tl', x: hw * 0.78, y: L.centerY + hh * 0.78, rz: -0.22 },
            { tag: 'tr', x: -hw * 0.76, y: L.centerY + hh * 0.72, rz: 0.24 },
            { tag: 'bl', x: hw * 0.70, y: L.centerY - hh * 0.80, rz: 0.18 },
            { tag: 'br', x: -hw * 0.68, y: L.centerY - hh * 0.80, rz: -0.18 }
        ];
        for (const c of corners) {
            const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, L.slabThick + 0.036 * S, 0.018 * S, 2, 2.4));
            const clasp = makeMesh(`shield_corner_clasp_${c.tag}`, claspGeo, matIron);
            clasp.position.set(c.x, c.y, L.slabCenterZ);
            clasp.rotation.z = c.rz;
            animGroup.add(clasp);
            claspGeo.dispose();

            const stud = makeMesh(`corner_stud_${c.tag}`, rivetGeo, matBrass);
            stud.position.set(c.x, c.y, L.slabFrontZ + 0.020 * S);
            animGroup.add(stud);
        }

        // Side forged iron shackle rings
        const ringGeo = new THREE.TorusGeometry(L.rShackle, 0.010 * S, 6, 14);
        for (const sx of [-1, 1]) {
            const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, 2.4));
            const lug = makeMesh(`shield_side_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
            lug.position.set(sx * (hw * 0.96), L.centerY + 0.06 * S, L.slabCenterZ);
            animGroup.add(lug);
            lugGeo.dispose();

            const shackle = makeMesh(`shield_side_shackle_${sx > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
            shackle.position.set(sx * (hw * 1.02 + L.rShackle * 0.65), L.centerY + 0.06 * S, L.slabCenterZ);
            shackle.rotation.y = Math.PI * 0.5;
            shackle.rotation.x = 0.25 + (rand() - 0.5) * 0.15;
            animGroup.add(shackle);
        }
        ringGeo.dispose();
    } else {
        // Unbound raw carved stone side lugs for distinct alternate silhouette
        for (const sx of [-1, 1]) {
            const stoneLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.16 * S, L.slabThick * 0.78, 0.018 * S, 2, 2.3));
            const stoneLug = makeMesh(`shield_stone_lug_${sx > 0 ? 'l' : 'r'}`, stoneLugGeo, matStoneDark);
            stoneLug.position.set(sx * (hw * 0.94), L.centerY + 0.04 * S, L.slabCenterZ);
            animGroup.add(stoneLug);
            stoneLugGeo.dispose();
        }
    }

    // Layer 5: Rear (-Z) Ergonomic Grip, Forged Brackets, Forearm Cushion, Straps & Stone Ribs
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matIron, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'shield_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Heavy forged iron U-brackets anchoring the grip at [0, 0, 0] solidly into the stone slab
    for (const sy of [-1, 1]) {
        const yBrk = sy * (L.gripLen * 0.5 + 0.012 * S);
        const brk = makeStrutBetween(
            `shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`,
            [0, yBrk, 0],
            [0, yBrk, L.slabBackZ + 0.025 * S],
            [0.022 * S, 0.026 * S],
            matIron,
            { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.022 * S, 0.010 * S, 2, 2.4));
        const plate = makeMesh(`shield_grip_anchor_${sy > 0 ? 'top' : 'bot'}`, plateGeo, matIron);
        plate.position.set(0, yBrk, L.slabBackZ - 0.004 * S);
        animGroup.add(plate);
        plateGeo.dispose();
        void brk;
    }

    // Rear stone structural reinforcement ribs (breaks up BACK 3/4 silhouette)
    for (const sx of [-1, 1]) {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.h * 0.72, 0.028 * S, 0.012 * S, 2, 2.35));
        const rib = markNamedPart(makeMesh(`shield_rear_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matStoneDark));
        rib.position.set(sx * (hw * 0.56), L.centerY, L.slabBackZ - 0.006 * S);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Sculpted leather forearm cushion pad on -Z face
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.34 * S, 0.036 * S, 0.016 * S, 2, 2.45));
    const armPad = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matLeather));
    armPad.position.set(L.armPadX, L.centerY + 0.02 * S, L.slabBackZ - 0.012 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    // Dual curved leather forearm straps + chunky brass buckles
    for (const [sIdx, sy] of [-0.095 * S, 0.125 * S].entries()) {
        const yStrap = L.centerY + sy;
        const strapPts = [
            [L.armPadX - 0.088 * S, yStrap, L.slabBackZ + 0.012 * S],
            [L.armPadX - 0.078 * S, yStrap, L.slabBackZ - 0.072 * S],
            [L.armPadX, yStrap, L.slabBackZ - 0.110 * S],
            [L.armPadX + 0.078 * S, yStrap, L.slabBackZ - 0.072 * S],
            [L.armPadX + 0.088 * S, yStrap, L.slabBackZ + 0.012 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.020 * S, 12, 6, {
            profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`shield_forearm_strap_${sIdx + 1}`, strapGeo, matLeather)));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.018 * S, 0.008 * S, 2, 2.4));
        const buckle = makeMesh(`shield_strap_buckle_${sIdx + 1}`, buckleGeo, matBrass);
        buckle.position.set(L.armPadX, yStrap, L.slabBackZ - 0.112 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();

        for (const sx of [-1, 1]) {
            const staple = makeMesh(`strap_rivet_${sIdx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
            staple.position.set(L.armPadX + sx * 0.086 * S, yStrap, L.slabBackZ - 0.010 * S);
            animGroup.add(staple);
        }
    }
    rivetGeo.dispose();

    // Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('grip_offhand', animGroup, [L.armPadX, L.centerY + 0.02 * S, -0.01 * S], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, whorlCenterY, L.tabletFrontZ + 0.04 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}