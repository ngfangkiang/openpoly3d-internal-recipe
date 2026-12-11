// Asset: harpoon_spear_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky nautical vinyl_chibi harpoon spear gun (grip-center [0,0,0], muzzle +Z)
// Rig: recoil_slide_pivot (prismatic -Z), reel_drum_pivot (X spin), core_pivot (depth crystal)

export const meta = {
    id: 'harpoon_spear_gun',
    name: 'Harpoon Spear Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'recoil_slide', 'reel_mechanism'],
    sceneTags: ['weapon', 'harpoon', 'speargun', 'ranged', 'maritime', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.34, max: 0.60, step: 0.06 },
        hasLineReel: { type: 'boolean', group: 'structure', default: true },
        hasTwinBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nautilus Captain Harpoon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.46, hasLineReel: true, hasTwinBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Diver Pistol Speargun', values: { rarity: 'rare', accentColor: '', barrelLength: 0.34, hasLineReel: false, hasTwinBands: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Leviathan Heavy Harpoon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.60, hasLineReel: true, hasTwinBands: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Biolume Speargun', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.52, hasLineReel: true, hasTwinBands: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pneumatic Reef Carbine', values: { rarity: 'rare', accentColor: '#FF9E2C', barrelLength: 0.42, hasLineReel: true, hasTwinBands: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['deep_sea_diver', 'nautical_diving_helmet', 'abyssal_harpoon_bolt', 'sunken_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeCogPoints,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.34, 0.60, 0.46);
    const hasLineReel = options.hasLineReel !== undefined ? Boolean(options.hasLineReel) : true;
    const hasTwinBands = options.hasTwinBands !== undefined ? Boolean(options.hasTwinBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasLineReel, hasTwinBands, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#8C6239', brass: '#B8C4D0', steel: '#D0DCE8', iron: '#3A414A', band: '#2FA4B8', rope: '#D8C9A3', glow: '#00E5FF' },
        epic: { wood: '#4E372B', brass: '#B88644', steel: '#B4C0CE', iron: '#2A2E38', band: '#7A4BA8', rope: '#C9B99B', glow: '#FF3B6B' },
        legendary: { wood: '#9C6B3F', brass: '#D4A24C', steel: '#DCE4EC', iron: '#343B44', band: '#C93B4B', rope: '#E2D2AC', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelStartZ = 0.21 * S;
    const barrelLen = barrelLength * S;
    const barrelEndZ = barrelStartZ + barrelLen;
    const harpoonTipZ = barrelEndZ + 0.145 * S;

    const L = strictLayout({
        S,
        hasLineReel,
        hasTwinBands,
        stockRearZ: -0.26 * S,
        recW: 0.088 * S,
        recH: 0.112 * S,
        recL: 0.275 * S,
        recY: 0.106 * S,
        recZ: 0.075 * S,
        barrelY: 0.128 * S,
        barrelStartZ,
        barrelLen,
        barrelEndZ,
        rBarrel: 0.027 * S,
        rTube: 0.022 * S,
        rGrip: 0.024 * S,
        rGauge: 0.032 * S,
        rReel: 0.048 * S,
        reelY: 0.012 * S,
        reelZ: 0.30 * S,
        slideRestZ: 0.14 * S,
        recoilStroke: 0.075 * S,
        harpoonTipZ,
        muzzleZ: harpoonTipZ + 0.016 * S
    });

    const matWood = makeMat('mat_wpn_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matBrass = makeMat('mat_wpn_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_wpn_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_wpn_iron', 'primary_surface', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80 });
    const matBand = makeMat('mat_wpn_band', 'secondary_trim', { color: pal.band, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matRope = makeMat('mat_wpn_rope', 'cloth_accent', { color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_wpn_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.34, depthWrite: false });
    const matGlow = makeMat('mat_wpn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_brass) matByName.mat_wpn_brass.color.set(p.brass);
        if (matByName.mat_wpn_steel) matByName.mat_wpn_steel.color.set(p.steel);
        if (matByName.mat_wpn_iron) matByName.mat_wpn_iron.color.set(p.iron);
        if (matByName.mat_wpn_band) matByName.mat_wpn_band.color.set(p.band);
        if (matByName.mat_wpn_glow) {
            matByName.mat_wpn_glow.color.set(g);
            setDayEmissive(matByName.mat_wpn_glow, g, 0.35);
            setNightEmissive(matByName.mat_wpn_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip (strictly centered at [0, 0, 0]) & Trigger Assembly
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.095 * S], [0.022 * S, -0.095 * S],
        [0.036 * S, 0.055 * S], [-0.024 * S, 0.068 * S]
    ], 0.044 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const gripMesh = markNamedPart(makeMesh('harpoon_pistol_grip', gripGeo, matWood));
    gripMesh.position.set(0, -0.008 * S, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(L.rGrip * 1.12, -0.072 * S, 0.036 * S, {
        turns: 4.5, width: 0.014 * S, thickness: 0.005 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('harpoon_grip_wrap', gripWrapGeo, matBand);
    gripWrap.position.set(0, -0.006 * S, 0.003 * S);
    gripWrap.rotation.x = 0.15;
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.064 * S, 0.008 * S, 2, 2.4));
    const pommelCap = makeMesh('harpoon_grip_pommel', pommelGeo, matBrass);
    pommelCap.position.set(0, -0.102 * S, -0.006 * S);
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const tGuardGeo = makeTaperedTube([
        [0, -0.048 * S, 0.014 * S],
        [0, -0.052 * S, 0.076 * S],
        [0, 0.005 * S, 0.096 * S],
        [0, 0.060 * S, 0.088 * S]
    ], [0.008 * S, 0.009 * S, 0.009 * S, 0.008 * S], 14, 8, { profile: 'd_trim', aspect: 1.5, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('harpoon_trigger_guard', tGuardGeo, matBrass)));
    tGuardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.034 * S, 0.056 * S], [0.056 * S, 0.056 * S],
        [0.048 * S, 0.004 * S], [0.060 * S, -0.018 * S],
        [0.040 * S, -0.020 * S], [0.032 * S, 0.012 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    animGroup.add(makeMesh('harpoon_trigger', triggerGeo, matSteel));
    triggerGeo.dispose();

    // 2. Nautical Wooden Buttstock (-Z rear of grip)
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.stockRearZ + 0.022 * S, 0.008 * S],
        [L.stockRearZ + 0.022 * S, 0.132 * S],
        [-0.145 * S, 0.144 * S],
        [-0.045 * S, 0.126 * S],
        [-0.038 * S, 0.060 * S],
        [-0.135 * S, 0.052 * S]
    ], 0.058 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.10);
    animGroup.add(markNamedPart(makeMesh('harpoon_buttstock', stockGeo, matWood)));
    stockGeo.dispose();

    const stockCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.036 * S, 0.009 * S, 2, 2.4));
    const stockCollar = makeMesh('harpoon_stock_collar', stockCollarGeo, matBrass);
    stockCollar.position.set(0, 0.095 * S, -0.056 * S);
    animGroup.add(stockCollar);
    stockCollarGeo.dispose();

    const buttPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.136 * S, 0.032 * S, 0.010 * S, 2, 2.45));
    const buttPad = markNamedPart(makeMesh('harpoon_buttpad', buttPadGeo, matBand));
    buttPad.position.set(0, 0.070 * S, L.stockRearZ);
    animGroup.add(buttPad);
    buttPadGeo.dispose();

    const slingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const slingRing = makeMesh('harpoon_sling_swivel', slingGeo, matBrass);
    slingRing.position.set(0, 0.014 * S, L.stockRearZ + 0.048 * S);
    slingRing.rotation.y = Math.PI * 0.5;
    animGroup.add(slingRing);
    slingGeo.dispose();

    // 3. Receiver Housing, Recessed Side Bays, Pressure Gauge (+X) & Valve Wheel (-X)
    const recGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recL, 0.016 * S, 2, 2.55));
    const recMesh = markNamedPart(makeMesh('harpoon_receiver', recGeo, matIron));
    recMesh.position.set(0, L.recY, L.recZ);
    animGroup.add(recMesh);
    recGeo.dispose();

    const topBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.72, 0.028 * S, L.recL * 0.88, 0.008 * S, 2, 2.5));
    const topBridge = makeMesh('harpoon_top_bridge', topBridgeGeo, matBrass);
    topBridge.position.set(0, L.recY + L.recH * 0.5 + 0.008 * S, L.recZ + 0.008 * S);
    animGroup.add(topBridge);
    topBridgeGeo.dispose();

    for (const sx of [-1, 1]) {
        const bayGeo = makeRecessedPanel(0.018 * S, L.recH * 0.62, 0.138 * S, 0.010 * S, 0.007 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const bayMesh = makeMesh(`harpoon_rec_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matBrass);
        bayMesh.position.set(sx * (L.recW * 0.5 + 0.005 * S), L.recY, 0.028 * S);
        animGroup.add(bayMesh);
        bayGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const rz of [-0.032 * S, 0.092 * S, 0.190 * S]) {
            for (const ry of [L.recY - 0.036 * S, L.recY + 0.036 * S]) {
                const riv = makeMesh(`rec_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(rz * 100)}_${Math.round(ry * 100)}`, rivetGeo, matSteel);
                riv.position.set(sx * (L.recW * 0.5 + 0.003 * S), ry, rz);
                animGroup.add(riv);
            }
        }
    }
    rivetGeo.dispose();

    // Asymmetric +X Nautical Pressure Gauge with Circular Dial Decal
    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGauge * 0.72, 0], [L.rGauge * 0.78, 0.008 * S],
        [L.rGauge, 0.012 * S], [L.rGauge, 0.024 * S], [L.rGauge * 0.84, 0.026 * S], [0, 0.026 * S]
    ], 16), 0.12);
    const gaugeMesh = markNamedPart(makeMesh('harpoon_pressure_gauge', gaugeGeo, matBrass));
    gaugeMesh.position.set(L.recW * 0.5 - 0.002 * S, L.recY + 0.006 * S, 0.158 * S);
    gaugeMesh.rotation.z = -Math.PI * 0.5;
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const dialMat = makeCanvasDecal('mat_harpoon_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx2d.fillStyle = '#F6EFE0';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2A313B';
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.76, -0.3, 0.85);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = '#2A313B';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2A313B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#2A313B';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + r * 0.52, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.08 });
    mountSurfaceDecal('harpoon_gauge_dial', gaugeMesh, dialMat, [L.rGauge * 1.46, L.rGauge * 1.46], {
        face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.78, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const lensMesh = makeMesh('harpoon_gauge_lens', lensGeo, matGlass, false);
    lensMesh.position.set(L.recW * 0.5 + 0.022 * S, L.recY + 0.006 * S, 0.158 * S);
    lensMesh.rotation.z = -Math.PI * 0.5;
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // Asymmetric -X Pressure Valve Wheel & Copper Conduit Pipe
    const valvePts = makeCogPoints(6, 0.028 * S, 0.019 * S, 0.46);
    const valveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(valvePts, 0.012 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.12);
    const valveMesh = markNamedPart(makeMesh('harpoon_pressure_valve', valveGeo, matBand));
    valveMesh.position.set(-(L.recW * 0.5 + 0.014 * S), L.recY + 0.006 * S, 0.158 * S);
    animGroup.add(valveMesh);
    valveGeo.dispose();

    const pipeGeo = makeTaperedTube([
        [-(L.recW * 0.5 + 0.004 * S), L.recY - 0.014 * S, 0.158 * S],
        [-(L.recW * 0.5 + 0.018 * S), L.recY - 0.036 * S, 0.185 * S],
        [-0.018 * S, 0.068 * S, 0.228 * S]
    ], 0.0075 * S, 10, 8, { profile: 'round' });
    animGroup.add(makeMesh('harpoon_pressure_pipe', pipeGeo, matBrass));
    pipeGeo.dispose();

    // 4. Protected Core Pivot (Depth Pressure Biolume Crystal) & Top Optic Rail
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recY + L.recH * 0.5 + 0.038 * S, 0.085 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('harpoon_depth_crystal', crystalGeo, matGlow, false));
    crystalGeo.dispose();

    for (const sx of [-1, 1]) {
        const cageBarGeo = makeTaperedTube([
            [sx * 0.026 * S, L.recY + L.recH * 0.5 + 0.012 * S, 0.042 * S],
            [sx * 0.030 * S, L.recY + L.recH * 0.5 + 0.056 * S, 0.085 * S],
            [sx * 0.026 * S, L.recY + L.recH * 0.5 + 0.012 * S, 0.128 * S]
        ], 0.0055 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`harpoon_core_cage_${sx > 0 ? 'l' : 'r'}`, cageBarGeo, matBrass));
        cageBarGeo.dispose();
    }

    const sightBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.020 * S, 0.068 * S, 0.005 * S, 2, 2.4));
    const sightBase = makeMesh('harpoon_rear_sight', sightBaseGeo, matIron);
    sightBase.position.set(0, L.recY + L.recH * 0.5 + 0.026 * S, -0.012 * S);
    animGroup.add(sightBase);
    sightBaseGeo.dispose();

    // 5. Main Barrel, Underbarrel Pneumatic Cylinder & Sculpted Foregrip
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel * 1.24, 0], [L.rBarrel * 1.24, 0.045 * S],
        [L.rBarrel * 1.06, 0.065 * S], [L.rBarrel * 0.96, L.barrelLen * 0.68],
        [L.rBarrel * 1.12, L.barrelLen * 0.92], [L.rBarrel * 1.04, L.barrelLen], [0, L.barrelLen]
    ], 16), 0.12);
    const barrelMesh = markNamedPart(makeMesh('harpoon_main_barrel', barrelGeo, matIron));
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    barrelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const railChannelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, L.barrelLen * 0.92, 0.005 * S, 2, 2.4));
    const railChannel = makeMesh('harpoon_spear_rail', railChannelGeo, matBrass);
    railChannel.position.set(0, L.barrelY + L.rBarrel * 0.85, L.barrelStartZ + L.barrelLen * 0.48);
    animGroup.add(railChannel);
    railChannelGeo.dispose();

    const underTubeLen = L.barrelLen * 0.76;
    const underTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTube, 0], [L.rTube * 1.06, underTubeLen * 0.15],
        [L.rTube, underTubeLen * 0.88], [L.rTube * 0.72, underTubeLen], [0, underTubeLen]
    ], 14), 0.10);
    const underTube = markNamedPart(makeMesh('harpoon_pressure_cylinder', underTubeGeo, matBrass));
    underTube.position.set(0, 0.072 * S, L.barrelStartZ - 0.015 * S);
    underTube.rotation.x = Math.PI * 0.5;
    animGroup.add(underTube);
    underTubeGeo.dispose();

    const foregripZ = L.barrelStartZ + Math.min(0.11 * S, L.barrelLen * 0.28);
    const foregripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.036 * S, 0.022 * S], [0.033 * S, 0.048 * S],
        [0.037 * S, 0.074 * S], [0.033 * S, 0.100 * S], [0.036 * S, 0.126 * S],
        [0.028 * S, 0.148 * S], [0, 0.148 * S]
    ], 14), 0.08);
    const foregrip = markNamedPart(makeMesh('harpoon_foregrip', foregripGeo, matWood));
    foregrip.position.set(0, 0.072 * S, foregripZ - 0.055 * S);
    foregrip.rotation.x = Math.PI * 0.5;
    animGroup.add(foregrip);
    foregripGeo.dispose();

    for (const clampFrac of [0.24, 0.72]) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.098 * S, 0.026 * S, 0.008 * S, 2, 2.4));
        const clampMesh = makeMesh(`harpoon_barrel_clamp_${Math.round(clampFrac * 100)}`, clampGeo, matBrass);
        clampMesh.position.set(0, 0.102 * S, L.barrelStartZ + L.barrelLen * clampFrac);
        animGroup.add(clampMesh);
        clampGeo.dispose();
    }

    // 6. Muzzle Crown + Conditional Twin Propulsion Bands (Structure Knob 1)
    if (L.hasTwinBands) {
        const yokeW = 0.155 * S;
        const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-yokeW, 0.018 * S], [-yokeW * 0.88, -0.024 * S], [-0.036 * S, -0.044 * S],
            [0.036 * S, -0.044 * S], [yokeW * 0.88, -0.024 * S], [yokeW, 0.018 * S],
            [yokeW * 0.76, 0.042 * S], [0.038 * S, 0.028 * S], [-0.038 * S, 0.028 * S], [-yokeW * 0.76, 0.042 * S]
        ], 0.048 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
        const yokeMesh = markNamedPart(makeMesh('harpoon_muzzle_yoke', yokeGeo, matBrass));
        yokeMesh.position.set(0, L.barrelY, L.barrelEndZ - 0.032 * S);
        animGroup.add(yokeMesh);
        yokeGeo.dispose();

        for (const sx of [-1, 1]) {
            const bandGeo = makeTaperedTube([
                [sx * (yokeW * 0.84), L.barrelY + 0.008 * S, L.barrelEndZ - 0.030 * S],
                [sx * (yokeW * 0.56), L.barrelY + 0.016 * S, L.barrelStartZ + L.barrelLen * 0.45],
                [sx * 0.046 * S, L.barrelY + 0.018 * S, L.slideRestZ + 0.055 * S]
            ], 0.0135 * S, 12, 10, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`harpoon_propulsion_band_${sx > 0 ? 'l' : 'r'}`, bandGeo, matBand)));
            bandGeo.dispose();

            const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.036 * S, 0.007 * S, 2, 2.4));
            const lug = makeMesh(`harpoon_band_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
            lug.position.set(sx * (yokeW * 0.84), L.barrelY + 0.008 * S, L.barrelEndZ - 0.030 * S);
            animGroup.add(lug);
            lugGeo.dispose();
        }
    } else {
        const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, 0.072 * S, 0.012 * S, 2, 2.45));
        const brakeMesh = markNamedPart(makeMesh('harpoon_pneumatic_brake', brakeGeo, matBrass));
        brakeMesh.position.set(0, L.barrelY, L.barrelEndZ - 0.032 * S);
        animGroup.add(brakeMesh);
        brakeGeo.dispose();

        for (const sx of [-1, 1]) {
            const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-0.045 * S, -0.026 * S], [0.038 * S, -0.016 * S],
                [0.038 * S, 0.016 * S], [-0.045 * S, 0.026 * S]
            ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
            const fin = makeMesh(`harpoon_brake_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matIron);
            fin.position.set(sx * 0.044 * S, L.barrelY, L.barrelEndZ - 0.034 * S);
            animGroup.add(fin);
            finGeo.dispose();
        }
    }

    // 7. Recoil Slide Pivot (-Z Prismatic) + Loaded Barbed Harpoon Spear
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.slideRestZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.036 * S, 0.084 * S, 0.008 * S, 2, 2.4));
    const carriage = markNamedPart(makeMesh('harpoon_slide_carriage', carriageGeo, matBrass));
    carriage.position.set(0, 0.016 * S, 0.038 * S);
    recoilOffset.add(carriage);
    carriageGeo.dispose();

    const shaftLen = (L.harpoonTipZ - 0.075 * S) - L.slideRestZ;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.012 * S, shaftLen * 0.88],
        [0.017 * S, shaftLen * 0.94], [0.014 * S, shaftLen], [0, shaftLen]
    ], 12), 0.14);
    const shaftMesh = markNamedPart(makeMesh('harpoon_spear_shaft', shaftGeo, matSteel));
    shaftMesh.position.set(0, 0, 0.015 * S);
    shaftMesh.rotation.x = Math.PI * 0.5;
    recoilOffset.add(shaftMesh);
    shaftGeo.dispose();

    const headLocalZ = L.harpoonTipZ - L.slideRestZ;
    const headBaseZ = headLocalZ - 0.135 * S;
    const spearHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [headBaseZ, 0.008 * S],
        [headBaseZ - 0.022 * S, 0.056 * S],
        [headBaseZ + 0.048 * S, 0.042 * S],
        [headLocalZ, 0.005 * S],
        [headLocalZ, -0.005 * S],
        [headBaseZ + 0.048 * S, -0.042 * S],
        [headBaseZ - 0.022 * S, -0.056 * S],
        [headBaseZ, -0.008 * S]
    ], 0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
    const spearHead = markNamedPart(makeMesh('harpoon_barbed_head', spearHeadGeo, matSteel));
    recoilOffset.add(spearHead);
    spearHeadGeo.dispose();

    const spearRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, 0.010 * S], [0.024 * S, 0.026 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]
    ], 12), 0.12);
    const spearRing = makeMesh('harpoon_tip_collar', spearRingGeo, matBrass);
    spearRing.position.set(0, 0, headBaseZ - 0.028 * S);
    spearRing.rotation.x = Math.PI * 0.5;
    recoilOffset.add(spearRing);
    spearRingGeo.dispose();

    if (roleProfile.enableEnergyCore || nightMode) {
        const tipGlowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.016 * S, 0.042 * S, 0.005 * S, 2, 2.4));
        const tipGlow = makeMesh('harpoon_tip_rune', tipGlowGeo, matGlow, false);
        tipGlow.position.set(0, 0, headBaseZ + 0.036 * S);
        recoilOffset.add(tipGlow);
        tipGlowGeo.dispose();
    }

    // 8. Conditional Underbarrel Nautical Line Reel (Structure Knob 2)
    if (L.hasLineReel) {
        const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.032 * S, 0.072 * S], [0.032 * S, 0.072 * S],
            [0.024 * S, 0.008 * S], [-0.024 * S, 0.008 * S]
        ], 0.078 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
        const bracket = markNamedPart(makeMesh('harpoon_reel_bracket', bracketGeo, matIron));
        bracket.position.set(0, 0, L.reelZ);
        animGroup.add(bracket);
        bracketGeo.dispose();

        const reelPivot = markNamedPart(mountPivotAtLocal('reel_drum_pivot', animGroup, [0, L.reelY, L.reelZ], {
            role: 'reel_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        }));

        const ropeCoilGeo = makeLatheProfile([
            [0, -0.028 * S], [L.rReel * 0.72, -0.028 * S],
            [L.rReel * 0.80, -0.018 * S], [L.rReel * 0.74, -0.008 * S],
            [L.rReel * 0.82, 0], [L.rReel * 0.74, 0.008 * S],
            [L.rReel * 0.80, 0.018 * S], [L.rReel * 0.72, 0.028 * S], [0, 0.028 * S]
        ], 16);
        const ropeCoil = markNamedPart(makeMesh('harpoon_rope_spool', ropeCoilGeo, matRope));
        ropeCoil.rotation.z = -Math.PI * 0.5;
        reelPivot.add(ropeCoil);
        ropeCoilGeo.dispose();

        for (const sx of [-1, 1]) {
            const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [L.rReel, 0], [L.rReel, 0.010 * S],
                [L.rReel * 0.42, 0.013 * S], [L.rReel * 0.36, 0.020 * S], [0, 0.020 * S]
            ], 16), 0.12);
            const flange = makeMesh(`harpoon_reel_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
            flange.position.set(sx * 0.028 * S, 0, 0);
            flange.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            reelPivot.add(flange);
            flangeGeo.dispose();
        }

        const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.056 * S, 0.016 * S, 0.004 * S, 2, 2.3));
        const crankArm = makeMesh('harpoon_reel_crank', crankArmGeo, matSteel);
        crankArm.position.set(0.052 * S, 0.020 * S, 0);
        reelPivot.add(crankArm);
        crankArmGeo.dispose();

        const crankKnobGeo = makeLatheProfile([
            [0, 0], [0.010 * S, 0], [0.013 * S, 0.012 * S], [0.011 * S, 0.026 * S], [0, 0.028 * S]
        ], 12);
        const crankKnob = makeMesh('harpoon_reel_knob', crankKnobGeo, matWood);
        crankKnob.position.set(0.056 * S, 0.042 * S, 0);
        crankKnob.rotation.z = -Math.PI * 0.5;
        reelPivot.add(crankKnob);
        crankKnobGeo.dispose();

        const guideEyeGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
        const guideEye = makeMesh('harpoon_line_guide', guideEyeGeo, matBrass);
        guideEye.position.set(0, L.barrelY - 0.044 * S, L.barrelEndZ - 0.036 * S);
        animGroup.add(guideEye);
        guideEyeGeo.dispose();

        const tetherGeo = makeTaperedTube([
            [0, L.reelY + L.rReel * 0.65, L.reelZ + 0.016 * S],
            [0, L.barrelY - 0.046 * S, L.barrelEndZ - 0.040 * S],
            [0, L.barrelY - 0.008 * S, L.barrelEndZ + 0.002 * S]
        ], 0.0048 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('harpoon_tether_line', tetherGeo, matRope));
        tetherGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, 0.052 * S, foregripZ + 0.02 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.recY + L.recH * 0.5 + 0.038 * S, -0.012 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}