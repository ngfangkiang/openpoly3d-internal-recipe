// Asset: iron_foundry_ladle | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Description: An industrial-grade molten metal pouring ladle with heavy gear assembly, pouring wheel, and liquid lava core.

export const meta = {
    id: 'iron_foundry_ladle',
    name: 'Iron Foundry Ladle',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'molten_containment'],
    sceneTags: ['foundry', 'ladle', 'factory', 'machinery', 'molten', 'heavy_industry', 'steampunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'foundry_iron', options: ['foundry_iron', 'hazard_steel', 'corroded_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pouringAngle: { type: 'number', group: 'proportion', default: 0, min: -90, max: 90, step: 15 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Active Iron Foundry Ladle', values: { colorway: 'foundry_iron', accentColor: '', pouringAngle: 0, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Slag Ladle', values: { colorway: 'hazard_steel', accentColor: '', pouringAngle: 0, hasValveWheel: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Heavy Crucible Pour', values: { colorway: 'foundry_iron', accentColor: '#FFA726', pouringAngle: 30, hasValveWheel: true, nightMode: true, scale: 1.2 } },
        night_or_state: { label: 'High Heat Casting', values: { colorway: 'foundry_iron', accentColor: '#FF3D00', pouringAngle: 45, hasValveWheel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Inert Steel Crucible', values: { colorway: 'hazard_steel', accentColor: '', pouringAngle: -15, hasValveWheel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_steam_turbine_gear', 'heavy_gantry_crane', 'molten_ingot_mold', 'forge_furnace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['foundry_iron', 'hazard_steel', 'corroded_copper'], 'foundry_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pouringAngle = clamp(options.pouringAngle, -90, 90, 0);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pouringAngle, hasValveWheel, nightMode, scale: S });

    const PALETTES = {
        foundry_iron: { structural: '#3A414A', plating: '#2C3038', metal: '#8E9AA8', liquid: '#FF5722', trim: '#FF9800' },
        hazard_steel: { structural: '#E0A926', plating: '#3D4148', metal: '#B0BEC5', liquid: '#FF3D00', trim: '#FFEA00' },
        corroded_copper: { structural: '#2E5B50', plating: '#233E38', metal: '#D89E78', liquid: '#FF7043', trim: '#FFA726' }
    };
    const pal = PALETTES[colorway] || PALETTES.foundry_iron;
    const moltenHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({
        S,
        baseW: 1.4 * S,
        baseH: 0.12 * S,
        baseD: 1.4 * S,
        mastH: 1.15 * S,
        crucibleR: 0.38 * S,
        crucibleH: 0.78 * S,
        axleY: 0.75 * S
    });

    // Five PBR materials setup with roughness spread >= 0.24
    const matStructural = makeMat('mat_ladle_struct', 'metal_hardware', { color: pal.structural, roughness: 0.38, metalness: 0.55 });
    const matPlating = makeMat('mat_ladle_plating', 'metal_hardware', { color: pal.plating, roughness: 0.44, metalness: 0.50, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_ladle_metal', 'metal_hardware', { color: pal.metal, roughness: 0.20, metalness: 0.60 });
    const matBase = makeMat('mat_ladle_base', 'stone_mineral', { color: '#1B1E22', roughness: 0.90, metalness: 0.05 });
    const matLiquid = makeMat('mat_ladle_molten', 'emissive_core', {
        color: moltenHex, roughness: 0.12, metalness: 0.10,
        emissive: moltenHex, emissiveIntensity: nightMode ? 2.5 : 1.2,
        dayEmissive: moltenHex, dayEmissiveIntensity: 1.2,
        nightEmissive: moltenHex, nightEmissiveIntensity: 2.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.foundry_iron;
        const l = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_ladle_struct) matByName.mat_ladle_struct.color.set(p.structural);
        if (matByName.mat_ladle_plating) matByName.mat_ladle_plating.color.set(p.plating);
        if (matByName.mat_ladle_metal) matByName.mat_ladle_metal.color.set(p.metal);
        if (matByName.mat_ladle_molten) {
            matByName.mat_ladle_molten.color.set(l);
            setDayEmissive(matByName.mat_ladle_molten, l, 1.2);
            setNightEmissive(matByName.mat_ladle_molten, l, 2.5);
        }
    });

    // 1. Base Plate Floor
    const baseFloor = markNamedPart(makeMesh('ladle_concrete_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.02 * S, 2, 2.5), matBase));
    baseFloor.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseFloor);

    // 2. Heavy Gantry Upright Side Masts
    const mastProfile = [[0, 0], [0.12 * S, 0], [0.08 * S, L.mastH], [0, L.mastH]];
    for (const sgn of [-1, 1]) {
        const mast = makeMesh(`ladle_side_mast_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile(mastProfile, 12), matStructural);
        mast.position.set(sgn * 0.62 * S, L.baseH, 0);
        animGroup.add(mast);

        const hub = makeMesh(`ladle_bearing_hub_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, -0.06 * S], [0.11 * S, -0.06 * S], [0.11 * S, 0.06 * S], [0, 0.06 * S]], 10), matMetal);
        hub.rotation.x = Math.PI * 0.5;
        hub.position.set(sgn * 0.62 * S, L.axleY, 0);
        animGroup.add(hub);
    }

    // 3. Central Crucible Body Pivot (Supports pouring tilt rotation on X-Axis)
    const tiltRads = (pouringAngle * Math.PI) / 180;
    const cruciblePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-90, 90] }, idleMotion: { spinRpm: 0, spinAxis: 'x' }
    }));
    cruciblePivot.rotation.x = tiltRads;

    // Outer Crucible Shell Design
    const crucibleYPoints = [
        [0, -L.crucibleH * 0.5],
        [L.crucibleR * 0.85, -L.crucibleH * 0.5],
        [L.crucibleR, -L.crucibleH * 0.25],
        [L.crucibleR, L.crucibleH * 0.46],
        [L.crucibleR * 1.05, L.crucibleH * 0.5],
        [L.crucibleR * 0.90, L.crucibleH * 0.5]
    ];
    const crucibleGeo = makeLatheProfile(crucibleYPoints, 18);
    const mainCrucible = markNamedPart(makeMesh('ladle_crucible_hull', bakeConvexEdgeHighlight(crucibleGeo), matPlating));
    cruciblePivot.add(mainCrucible);

    // Reinforcing support ring collar around the crucible center
    const rimGeo = makeLatheProfile([[L.crucibleR, -0.05 * S], [L.crucibleR + 0.035 * S, -0.05 * S], [L.crucibleR + 0.035 * S, 0.05 * S], [L.crucibleR, 0.05 * S]], 16);
    const supportCollar = makeMesh('ladle_support_collar', rimGeo, matStructural);
    cruciblePivot.add(supportCollar);

    // Left/Right Axles connected to the bearings
    const axleGeo = makeLatheProfile([[0, -0.16 * S], [0.06 * S, -0.16 * S], [0.06 * S, 0.16 * S], [0, 0.16 * S]], 10);
    axleGeo.rotateZ(Math.PI * 0.5);
    const axleL = makeMesh('ladle_shaft_left', axleGeo, matMetal);
    axleL.position.set(-0.52 * S, 0, 0);
    const axleR = makeMesh('ladle_shaft_right', axleGeo, matMetal);
    axleR.position.set(0.52 * S, 0, 0);
    cruciblePivot.add(axleL, axleR);
    axleGeo.dispose();

    // Pouring Spout Lip Extrusion (Front asymmetrical accent)
    const spoutGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.22 * S, 0.015 * S, 1, 2.5);
    const spout = makeMesh('ladle_pouring_spout', spoutGeo, matPlating);
    spout.position.set(0, L.crucibleH * 0.44, L.crucibleR - 0.04 * S);
    spout.rotation.x = -Math.PI * 0.12;
    cruciblePivot.add(spout);
    spoutGeo.dispose();

    // 4. Liquid Molten Metal Core inside the Crucible (Glow surface)
    const liquidGeo = new THREE.CylinderGeometry(L.crucibleR * 0.91, L.crucibleR * 0.88, 0.02 * S, 16, 1);
    const liquidMesh = makeMesh('ladle_molten_core', liquidGeo, matLiquid, false);
    liquidMesh.position.set(0, L.crucibleH * 0.44, 0);
    cruciblePivot.add(liquidMesh);

    // 5. Decal: Foundry Pressure & Temperature Gauges
    const matGauge = makeCanvasDecal('mat_foundry_gauge', (ctx, w, h) => {
        ctx.fillStyle = '#1D2128';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#CFD8DC';
        ctx.lineWidth = 12;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx.stroke();
        // Danger sector
        ctx.strokeStyle = '#D32F2F';
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.40, -Math.PI * 0.25, Math.PI * 0.1); ctx.stroke();
        // Needle points to active temperature zone
        ctx.strokeStyle = moltenHex;
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.5); ctx.lineTo(w * 0.72, h * 0.35); ctx.stroke();
    }, { width: 256, height: 256, dayEmissive: moltenHex, dayEmissiveIntensity: 0.3, nightEmissive: moltenHex, nightEmissiveIntensity: 1.5 });
    mountSurfaceDecal('foundry_temp_monitor', mainCrucible, matGauge, [0.18 * S, 0.18 * S], { face: '+z', offsetUV: [-0.18 * S, 0.12 * S], surfaceOffset: 0.006 * S, parent: cruciblePivot });

    // 6. Actuator Gearboxes & Hand Pouring Wheel
    if (hasValveWheel) {
        const gearBoxGeo = makeRoundedBox(0.18 * S, 0.18 * S, 0.18 * S, 0.02 * S, 2, 2.5);
        const gearBox = makeMesh('ladle_tilt_gearbox', gearBoxGeo, matStructural);
        gearBox.position.set(0.72 * S, L.axleY, 0);
        animGroup.add(gearBox);
        gearBoxGeo.dispose();

        const wheelPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0.85 * S, L.axleY, 0.06 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'z' }
        }));
        const rimGeo = new THREE.TorusGeometry(0.16 * S, 0.02 * S, 8, 16);
        wheelPivot.add(makeMesh('ladle_handwheel_rim', rimGeo, matMetal));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.30 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5);
        const sp1 = makeMesh('ladle_wheel_spoke_1', spokeGeo, matStructural);
        const sp2 = makeMesh('ladle_wheel_spoke_2', spokeGeo, matStructural);
        sp2.rotation.z = Math.PI * 0.5;
        wheelPivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // Heavy locking rivets on base foundation
    const rivetGeo = makeRoundedBox(0.04 * S, 0.03 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rivet = makeMesh(`ladle_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            rivet.position.set(sx * (L.baseW * 0.44), L.baseH + 0.01 * S, sz * (L.baseD * 0.44));
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    // Sockets & Interfaces
    addSocket('port_a', animGroup, [-0.72 * S, L.axleY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['gantry_hook', 'pipe_port'] });
    addSocket('port_b', animGroup, [0.72 * S, L.axleY, 0], [0, Math.PI * 0.5, 0], { accepts: ['gantry_hook', 'pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_ladle_main_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}