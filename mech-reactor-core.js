// Asset: mech_reactor_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Concentric counter-rotating containment rings, plasma core, top turbine, telemetry console & pipe ports.

export const meta = {
    id: 'mech_reactor_core',
    name: 'Mech Reactor Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'energy_core', 'pipe_ports'],
    sceneTags: ['mech', 'reactor', 'core', 'sci_fi', 'turbine', 'machinery', 'generator', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titan_cobalt', options: ['titan_cobalt', 'hazard_amber', 'stealth_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasCoolingShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titan Cobalt Core',
            values: { colorway: 'titan_cobalt', accentColor: '', coilCount: 6, hasCoolingShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Coil Auxiliary',
            values: { colorway: 'stealth_olive', accentColor: '', coilCount: 4, hasCoolingShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Coil Overdrive',
            values: { colorway: 'hazard_amber', accentColor: '', coilCount: 8, hasCoolingShroud: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Reactor',
            values: { colorway: 'titan_cobalt', accentColor: '#00E5FF', coilCount: 6, hasCoolingShroud: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Exposed Industrial Core',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', coilCount: 8, hasCoolingShroud: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mech_hangar_gantry', 'plasma_coolant_manifold', 'orbital_capacitor_bank', 'heavy_mech_power_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_cobalt', 'hazard_amber', 'stealth_olive'], 'titan_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 4, 8, 6);
    const hasCoolingShroud = options.hasCoolingShroud !== undefined ? Boolean(options.hasCoolingShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasCoolingShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titan_cobalt: { armor: '#3A4B63', frame: '#2E343E', rotor: '#D4A24C', steel: '#B8C4D0', base: '#242932', glow: '#00E5FF' },
        hazard_amber: { armor: '#C97B2B', frame: '#323741', rotor: '#D4A24C', steel: '#BCC6D1', base: '#262A30', glow: '#FF9E2C' },
        stealth_olive: { armor: '#435446', frame: '#2B3036', rotor: '#B8C4D0', steel: '#8B96A3', base: '#21252B', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasCoolingShroud,
        baseW: 1.46 * S,
        baseH: 0.22 * S,
        baseD: 1.46 * S,
        deckTopY: 0.34 * S,
        rDeck: 0.62 * S,
        coreY: 0.98 * S,
        rCore: 0.18 * S,
        rGlass: 0.33 * S,
        glassH: 1.14 * S,
        rInnerRing: 0.42 * S,
        rOuterRing: 0.53 * S,
        rPillar: 0.72 * S,
        capBotY: 1.54 * S,
        capTopY: 1.84 * S,
        rotorY: 1.90 * S,
        rRotor: 0.36 * S,
        portY: 0.36 * S,
        portX: 0.84 * S,
        rGauge: 0.105 * S,
        rTank: 0.13 * S,
        topSocketY: 2.04 * S
    });

    const matBase = makeMat('mat_reactor_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_reactor_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_reactor_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matRotor = makeMat('mat_reactor_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_reactor_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_reactor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matCore = makeMat('mat_reactor_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matConsoleDecal = makeCanvasDecal('mat_reactor_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CORE MK-IV', 24, 58, w - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('OUT: 98.4%', 24, 102, w - 48);
        for (let b = 0; b < 6; b++) {
            const bh = 28 + ((b * 19 + 25) % 68);
            ctx2d.fillStyle = b < 4 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(26 + b * 34, h - 26 - bh, 24, bh);
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_reactor_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_reactor_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -h; i < w + h; i += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 24, 0);
            ctx2d.lineTo(i - 40, h); ctx2d.lineTo(i - 64, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(18, 28, w - 36, h - 56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH THERMAL', w * 0.5, h * 0.58, w - 52);
    }, { width: 256, height: 128, roughness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reactor_armor) matByName.mat_reactor_armor.color.set(p.armor);
        if (matByName.mat_reactor_frame) matByName.mat_reactor_frame.color.set(p.frame);
        if (matByName.mat_reactor_rotor) matByName.mat_reactor_rotor.color.set(p.rotor);
        if (matByName.mat_reactor_steel) matByName.mat_reactor_steel.color.set(p.steel);
        if (matByName.mat_reactor_base) matByName.mat_reactor_base.color.set(p.base);
        if (matByName.mat_reactor_core) {
            matByName.mat_reactor_core.color.set(g);
            setDayEmissive(matByName.mat_reactor_core, g, 0.48);
            setNightEmissive(matByName.mat_reactor_core, g, 1.75);
        }
        if (matByName.mat_reactor_console_ui) {
            setDayEmissive(matByName.mat_reactor_console_ui, g, 0.32);
            setNightEmissive(matByName.mat_reactor_console_ui, g, 1.35);
        }
        if (matByName.mat_reactor_gauge) {
            setDayEmissive(matByName.mat_reactor_gauge, g, 0.22);
            setNightEmissive(matByName.mat_reactor_gauge, g, 1.15);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'reactor_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const footGeo = makeRoundedBox(0.30 * S, 0.14 * S, 0.30 * S, 0.024 * S, 2, 2.4);
    const boltGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`reactor_shock_foot_${tag}`, footGeo, matFrame);
            foot.position.set(sx * 0.64 * S, 0.07 * S, sz * 0.64 * S);
            animGroup.add(foot);
            const bolt = makeMesh(`reactor_anchor_bolt_${tag}`, boltGeo, matRotor);
            bolt.position.set(sx * 0.64 * S, 0.155 * S, sz * 0.64 * S);
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const lowerDeckGeo = makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [L.rDeck, L.baseH - 0.02 * S],
        [L.rDeck, L.deckTopY - 0.03 * S],
        [L.rDeck - 0.04 * S, L.deckTopY],
        [0.44 * S, L.deckTopY],
        [0.42 * S, L.deckTopY + 0.10 * S],
        [0, L.deckTopY + 0.10 * S]
    ], 20);
    const lowerDeck = markNamedPart(makeMesh('reactor_lower_deck', bakeConvexEdgeHighlight(lowerDeckGeo), matArmor));
    animGroup.add(lowerDeck);
    lowerDeckGeo.dispose();

    const upperCapGeo = makeLatheProfile([
        [0, L.capBotY - 0.02 * S],
        [0.43 * S, L.capBotY - 0.02 * S],
        [0.46 * S, L.capBotY + 0.06 * S],
        [0.60 * S, L.capBotY + 0.10 * S],
        [0.58 * S, L.capTopY - 0.06 * S],
        [0.46 * S, L.capTopY],
        [0, L.capTopY]
    ], 20);
    const upperCap = markNamedPart(makeMesh('reactor_upper_crown', bakeConvexEdgeHighlight(upperCapGeo), matArmor));
    animGroup.add(upperCap);
    upperCapGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, L.coreY - L.glassH * 0.5],
        [L.rGlass, L.coreY - L.glassH * 0.5],
        [L.rGlass, L.coreY + L.glassH * 0.5],
        [0, L.coreY + L.glassH * 0.5]
    ], 20);
    const glassCylinder = markNamedPart(makeMesh('reactor_containment_glass', glassGeo, matGlass, false));
    animGroup.add(glassCylinder);
    glassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.04 * S, 0.04 * S] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
    }));
    const corePlasmaGeo = makeFaceted(makeLatheProfile([
        [0, -0.34 * S],
        [0.10 * S, -0.30 * S],
        [L.rCore, -0.14 * S],
        [L.rCore * 0.78, 0],
        [L.rCore, 0.14 * S],
        [0.10 * S, 0.30 * S],
        [0, 0.34 * S]
    ], 12));
    corePivot.add(markNamedPart(makeMesh('reactor_plasma_core', bakeConvexEdgeHighlight(corePlasmaGeo), matCore, false)));
    corePlasmaGeo.dispose();

    const poleCapGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.07 * S], [0.09 * S, 0.13 * S], [0, 0.13 * S]
    ], 14);
    const botPole = makeMesh('reactor_core_pole_bot', poleCapGeo, matFrame);
    botPole.position.set(0, -0.44 * S, 0);
    const topPole = makeMesh('reactor_core_pole_top', poleCapGeo, matFrame);
    topPole.rotation.z = Math.PI;
    topPole.position.set(0, 0.44 * S, 0);
    corePivot.add(botPole, topPole);
    poleCapGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(L.rCore + 0.015 * S, 0.016 * S, 8, 18);
    coreBandGeo.rotateX(Math.PI * 0.5);
    for (const [idx, yOff] of [-0.15 * S, 0, 0.15 * S].entries()) {
        const band = makeMesh(`reactor_plasma_band_${idx + 1}`, coreBandGeo, matRotor);
        band.position.set(0, yOff, 0);
        corePivot.add(band);
    }
    coreBandGeo.dispose();

    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing, 0.032 * S, 10, 24);
    innerTorusGeo.rotateX(Math.PI * 0.5);
    for (const [idx, yOff] of [-0.24 * S, 0.24 * S].entries()) {
        const rMesh = makeMesh(`reactor_inner_ring_${idx + 1}`, innerTorusGeo, matRotor);
        rMesh.position.set(0, yOff, 0);
        innerRingPivot.add(rMesh);
    }
    innerTorusGeo.dispose();
    const innerBarGeo = makeRoundedBox(0.038 * S, 0.52 * S, 0.056 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const bar = makeMesh(`reactor_inner_vane_${i + 1}`, innerBarGeo, matSteel);
        bar.position.set(Math.cos(ang) * L.rInnerRing, 0, Math.sin(ang) * L.rInnerRing);
        bar.rotation.y = -ang;
        innerRingPivot.add(bar);
    }
    innerBarGeo.dispose();

    const outerRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, 0.030 * S, 10, 28);
    outerTorusGeo.rotateX(Math.PI * 0.5);
    outerRingPivot.add(markNamedPart(makeMesh('reactor_outer_gyro_ring', outerTorusGeo, matSteel)));
    outerTorusGeo.dispose();

    const coilHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.13 * S, 0.018 * S, 2, 2.4));
    const coilGlowGeo = makeRoundedBox(0.032 * S, 0.16 * S, 0.032 * S, 0.006 * S, 1, 2.4);
    for (let c = 0; c < L.coilCount; c++) {
        const ang = (c / L.coilCount) * Math.PI * 2;
        const coil = makeMesh(`reactor_field_coil_${c + 1}`, coilHousingGeo, matRotor);
        coil.position.set(Math.cos(ang) * (L.rOuterRing + 0.015 * S), 0, Math.sin(ang) * (L.rOuterRing + 0.015 * S));
        coil.rotation.y = -ang;
        outerRingPivot.add(coil);

        const strip = makeMesh(`reactor_coil_node_${c + 1}`, coilGlowGeo, matCore, false);
        strip.position.set(Math.cos(ang) * (L.rOuterRing + 0.072 * S), 0, Math.sin(ang) * (L.rOuterRing + 0.072 * S));
        strip.rotation.y = -ang;
        outerRingPivot.add(strip);
    }
    coilHousingGeo.dispose();
    coilGlowGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.07 * S], [0.13 * S, -0.07 * S], [0.13 * S, 0.05 * S], [0.08 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('reactor_turbine_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const rotorRimGeo = new THREE.TorusGeometry(L.rRotor, 0.024 * S, 8, 24);
    rotorRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('reactor_turbine_shroud', rotorRimGeo, matSteel));
    rotorRimGeo.dispose();

    const bladeGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.085 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < L.coilCount; b++) {
        const ang = (b / L.coilCount) * Math.PI * 2;
        const blade = makeMesh(`reactor_turbine_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * 0.22 * S, 0, Math.sin(ang) * 0.22 * S);
        blade.rotation.set(0.36, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 1.54 * S, 0.14 * S, 0.022 * S, 2, 2.45));
    const shroudFinGeo = makeRoundedBox(0.055 * S, 0.58 * S, 0.18 * S, 0.012 * S, 1, 2.4);
    for (let p = 0; p < 4; p++) {
        const ang = Math.PI * 0.25 + p * Math.PI * 0.5;
        const px = Math.cos(ang) * L.rPillar;
        const pz = Math.sin(ang) * L.rPillar;
        const pillar = makeMesh(`reactor_buttress_pillar_${p + 1}`, pillarGeo, matFrame);
        pillar.position.set(px, 0.96 * S, pz);
        pillar.rotation.y = -ang;
        animGroup.add(pillar);

        makeStrutBetween(
            `reactor_top_brace_${p + 1}`,
            [px * 0.94, 1.66 * S, pz * 0.94],
            [Math.cos(ang) * 0.48 * S, 1.72 * S, Math.sin(ang) * 0.48 * S],
            0.036 * S, matArmor, { embed: 0.03 * S, parent: animGroup }
        );
        makeStrutBetween(
            `reactor_bot_brace_${p + 1}`,
            [px * 0.94, 0.28 * S, pz * 0.94],
            [Math.cos(ang) * 0.52 * S, 0.26 * S, Math.sin(ang) * 0.52 * S],
            0.036 * S, matArmor, { embed: 0.03 * S, parent: animGroup }
        );

        if (L.hasCoolingShroud) {
            const fin = makeMesh(`reactor_shroud_plate_${p + 1}`, shroudFinGeo, matArmor);
            fin.position.set(Math.cos(ang) * (L.rPillar + 0.095 * S), 1.06 * S, Math.sin(ang) * (L.rPillar + 0.095 * S));
            fin.rotation.y = -ang;
            animGroup.add(fin);
        }
    }
    pillarGeo.dispose();
    shroudFinGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S],
        [0.125 * S, 0.045 * S], [0.125 * S, 0.24 * S], [0.08 * S, 0.24 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`reactor_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.24 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const consoleBox = markNamedPart(makeMesh(
        'reactor_front_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.34 * S, 0.16 * S, 0.035 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' })),
        matArmor
    ));
    consoleBox.position.set(0.12 * S, 0.36 * S, 0.68 * S);
    animGroup.add(consoleBox);
    mountSurfaceDecal('reactor_console_screen', consoleBox, matConsoleDecal, [0.36 * S, 0.25 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.14, 0], [L.rGauge * 1.14, 0.07 * S],
        [L.rGauge * 1.02, 0.085 * S], [0, 0.085 * S]
    ], 18);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('reactor_pressure_gauge_bezel', gaugeHousingGeo, matRotor));
    gaugeHousing.position.set(-0.28 * S, 0.38 * S, 0.67 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();
    mountSurfaceDecal('reactor_pressure_dial', gaugeHousing, matGaugeDecal, [L.rGauge * 1.82, L.rGauge * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, 0.68 * S], [L.rTank * 0.72, 0.78 * S], [0, 0.80 * S]
    ], 16);
    const coolantTank = markNamedPart(makeMesh('reactor_coolant_accumulator', tankGeo, matArmor));
    coolantTank.position.set(0.60 * S, 0.18 * S, -0.56 * S);
    animGroup.add(coolantTank);
    tankGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [0.60 * S, 0.94 * S, -0.56 * S],
        [0.58 * S, 1.18 * S, -0.52 * S],
        [0.44 * S, 1.38 * S, -0.38 * S],
        [0.34 * S, 1.56 * S, -0.26 * S]
    ], 0.036 * S, 14, 10);
    animGroup.add(makeMesh('reactor_coolant_conduit', conduitGeo, matFrame));
    conduitGeo.dispose();

    const mastBase = makeMesh('reactor_beacon_mast', makeRoundedBox(0.06 * S, 0.52 * S, 0.06 * S, 0.012 * S, 1, 2.5), matFrame);
    mastBase.position.set(-0.62 * S, 0.44 * S, -0.58 * S);
    const beaconOrb = makeMesh('reactor_status_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matCore, false);
    beaconOrb.position.set(-0.62 * S, 0.73 * S, -0.58 * S);
    animGroup.add(mastBase, beaconOrb);

    const rearBulkhead = markNamedPart(makeMesh(
        'reactor_rear_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.34 * S, 0.14 * S, 0.024 * S, 2, 2.45)),
        matFrame
    ));
    rearBulkhead.position.set(0, 0.36 * S, -0.68 * S);
    animGroup.add(rearBulkhead);
    mountSurfaceDecal('reactor_rear_hazard_plate', rearBulkhead, matHazardDecal, [0.48 * S, 0.22 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    if (L.hasCoolingShroud) {
        const heatFinGeo = makeRoundedBox(0.58 * S, 0.028 * S, 0.08 * S, 0.006 * S, 1, 2.5);
        for (let f = 0; f < 4; f++) {
            const fin = makeMesh(`reactor_rear_heatsink_${f + 1}`, heatFinGeo, matSteel);
            fin.position.set(0, 0.58 * S + f * 0.095 * S, -0.68 * S);
            animGroup.add(fin);
        }
        heatFinGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });

    addAutoCollider(baseSlab, { name: 'col_reactor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([lowerDeck, glassCylinder, upperCap], { name: 'col_reactor_core', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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