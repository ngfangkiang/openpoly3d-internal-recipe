// Asset: mech_power_cell | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Mech Energy Cell Pickup | Rig: handheld_showcase (core_pivot + pickup_center)
// Massing: Heavy docking plinth -> borosilicate containment chamber + spinning plasma core -> armored manifold cap & roll-cage

export const meta = {
    id: 'mech_power_cell',
    name: 'Mech Power Cell',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'energy_recharge', 'mech_battery'],
    sceneTags: ['mech', 'power_cell', 'battery', 'energy', 'scifi', 'pickup', 'powerup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        powerTier: {
            type: 'select',
            group: 'style',
            default: 'plasma',
            options: ['standard', 'plasma', 'overcharge']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        chargeLevel: {
            type: 'number',
            group: 'proportion',
            default: 0.78,
            min: 0.25,
            max: 1.0,
            step: 0.05
        },
        cellHeight: {
            type: 'number',
            group: 'proportion',
            default: 0.46,
            min: 0.36,
            max: 0.58,
            step: 0.02
        },
        hasArmorCage: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.80,
            max: 1.25,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Plasma Mech Cell',
            values: {
                powerTier: 'plasma',
                accentColor: '',
                chargeLevel: 0.78,
                cellHeight: 0.46,
                hasArmorCage: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Field Cell',
            values: {
                powerTier: 'standard',
                accentColor: '',
                chargeLevel: 0.40,
                cellHeight: 0.36,
                hasArmorCage: false,
                nightMode: false,
                scale: 0.82
            }
        },
        grand_max: {
            label: 'Heavy Titan Core',
            values: {
                powerTier: 'overcharge',
                accentColor: '',
                chargeLevel: 1.0,
                cellHeight: 0.58,
                hasArmorCage: true,
                nightMode: false,
                scale: 1.20
            }
        },
        night_or_state: {
            label: 'Night Active Core',
            values: {
                powerTier: 'plasma',
                accentColor: '#00E5FF',
                chargeLevel: 0.85,
                cellHeight: 0.48,
                hasArmorCage: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Stripped Overcharge Cell',
            values: {
                powerTier: 'overcharge',
                accentColor: '#FF9E2C',
                chargeLevel: 0.60,
                cellHeight: 0.42,
                hasArmorCage: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'mech_repair_kit',
        'plasma_ammo_canister',
        'mecha_charging_dock',
        'tactical_shield_booster'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        mountPivotAtLocal, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const powerTier = pick(options.powerTier, ['standard', 'plasma', 'overcharge'], 'plasma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.0, 0.78);
    const cellHeight = clamp(options.cellHeight, 0.36, 0.58, 0.46);
    const hasArmorCage = options.hasArmorCage !== undefined ? Boolean(options.hasArmorCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ powerTier, accentColor, chargeLevel, cellHeight, hasArmorCage, nightMode, scale: S });

    const rarityMap = { standard: 'rare', plasma: 'epic', overcharge: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        rarity: rarityMap[powerTier] || 'epic',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        standard: {
            armor: '#586674',
            frame: '#343B44',
            steel: '#B2BEC9',
            brass: '#D4A24C',
            core: '#FF9E2C',
            label: 'MK-II STD'
        },
        plasma: {
            armor: '#CBD5DF',
            frame: '#3B4654',
            steel: '#B8C4D0',
            brass: '#D4A24C',
            core: '#00E5FF',
            label: 'PLASMA-09'
        },
        overcharge: {
            armor: '#3C434F',
            frame: '#262B33',
            steel: '#C4CFD9',
            brass: '#E2A84B',
            core: '#FF3B6B',
            label: 'OVR-MAX'
        }
    };
    const pal = PALETTES[powerTier] || PALETTES.plasma;
    const coreHex = resolveHex(accentColor, pal.core);

    const totalH = cellHeight * S;
    const baseH = totalH * 0.20;
    const topH = totalH * 0.19;
    const coreBotY = baseH;
    const coreTopY = totalH - topH;
    const coreSpanH = coreTopY - coreBotY;
    const coreMidY = (coreBotY + coreTopY) * 0.5;

    const L = strictLayout({
        S,
        totalH,
        baseH,
        topH,
        coreBotY,
        coreTopY,
        coreSpanH,
        coreMidY,
        wBase: 0.24 * S,
        dBase: 0.24 * S,
        wTop: 0.228 * S,
        dTop: 0.228 * S,
        rGlass: 0.088 * S,
        rCore: 0.048 * S,
        rSpine: 0.016 * S,
        rRing: 0.064 * S,
        rTerm: 0.022 * S,
        rCage: 0.011 * S,
        rBolt: 0.009 * S,
        frontPanelW: 0.104 * S,
        frontPanelH: coreSpanH * 0.68,
        frontPanelD: 0.028 * S,
        hasArmorCage
    });

    const matArmor = makeMat('mat_cell_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.14,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool'
    });
    const matFrame = makeMat('mat_cell_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.74,
        metalness: 0.16,
        microKind: 'rubber',
        weathering: 'subtle',
        aoMode: 'cool'
    });
    const matSteel = makeMat('mat_cell_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#D4F2FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_cell_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const chargePct = Math.round(chargeLevel * 100);
    const matFrontDecal = makeCanvasDecal('mat_cell_telemetry_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181E26';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = Math.max(6, w * 0.025);
        ctx.strokeRect(w * 0.06, h * 0.05, w * 0.88, h * 0.90);

        ctx.fillStyle = '#E8F2FA';
        ctx.font = `bold ${Math.round(w * 0.13)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.16, w * 0.80);

        const bars = 6;
        const litBars = Math.max(1, Math.round(chargeLevel * bars));
        const barW = w * 0.64;
        const barH = h * 0.062;
        const startY = h * 0.70;
        const stepY = h * 0.085;
        for (let i = 0; i < bars; i++) {
            const y = startY - i * stepY;
            ctx.fillStyle = i < litBars ? coreHex : '#2D3744';
            ctx.fillRect((w - barW) * 0.5, y, barW, barH);
        }

        ctx.fillStyle = coreHex;
        ctx.font = `bold ${Math.round(w * 0.15)}px monospace`;
        ctx.fillText(`${chargePct}%`, w * 0.5, h * 0.86, w * 0.80);
    }, {
        width: 256,
        height: 512,
        roughness: 0.22,
        metalness: 0.05,
        transparent: false,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matRearDecal = makeCanvasDecal('mat_cell_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#20262E';
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.beginPath();
        ctx.rect(w * 0.08, h * 0.08, w * 0.84, h * 0.22);
        ctx.clip();
        ctx.fillStyle = '#E6A82E';
        ctx.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.22);
        ctx.fillStyle = '#1B2028';
        for (let x = -h; x < w + h; x += w * 0.18) {
            ctx.beginPath();
            ctx.moveTo(x, h * 0.08);
            ctx.lineTo(x + w * 0.09, h * 0.08);
            ctx.lineTo(x - w * 0.04, h * 0.30);
            ctx.lineTo(x - w * 0.13, h * 0.30);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        ctx.fillStyle = '#D8E3EC';
        ctx.font = `bold ${Math.round(w * 0.14)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-CORE', w * 0.5, h * 0.48, w * 0.80);
        ctx.fillStyle = '#92A2B2';
        ctx.font = `bold ${Math.round(w * 0.11)}px monospace`;
        ctx.fillText('4800 kW', w * 0.5, h * 0.68, w * 0.80);
        ctx.fillText('MECH-SPEC', w * 0.5, h * 0.84, w * 0.80);
    }, {
        width: 256,
        height: 256,
        roughness: 0.55,
        metalness: 0.05,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.powerTier] || PALETTES.plasma;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_cell_armor) matByName.mat_cell_armor.color.set(p.armor);
        if (matByName.mat_cell_frame) matByName.mat_cell_frame.color.set(p.frame);
        if (matByName.mat_cell_steel) matByName.mat_cell_steel.color.set(p.steel);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_core) {
            matByName.mat_cell_core.color.set(g);
            setDayEmissive(matByName.mat_cell_core, g, 0.42);
            setNightEmissive(matByName.mat_cell_core, g, 1.45);
        }
        if (matByName.mat_cell_telemetry_decal) {
            setDayEmissive(matByName.mat_cell_telemetry_decal, g, 0.25);
            setNightEmissive(matByName.mat_cell_telemetry_decal, g, 0.95);
        }
    });

    // ---- 1. Base Docking Plinth & Rubberized Skirt ----
    const skirtH = L.baseH * 0.36;
    const baseSkirtGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.wBase + 0.014 * S, skirtH, L.dBase + 0.014 * S, 0.014 * S, 2, 3.0)
    );
    const baseSkirt = markNamedPart(makeMesh('cell_base_skirt', baseSkirtGeo, matFrame));
    baseSkirt.position.set(0, skirtH * 0.5, 0);
    animGroup.add(baseSkirt);
    baseSkirtGeo.dispose();

    const baseArmorH = L.baseH - skirtH + 0.008 * S;
    const baseArmorGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.wBase, baseArmorH, L.dBase, 0.020 * S, 2, 3.2, 0.96)
    );
    const baseArmor = markNamedPart(makeMesh('cell_base_plinth', baseArmorGeo, matArmor));
    baseArmor.position.set(0, skirtH + baseArmorH * 0.5 - 0.006 * S, 0);
    animGroup.add(baseArmor);
    baseArmorGeo.dispose();

    const lowerManifoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.coreBotY - 0.014 * S],
        [L.rGlass + 0.022 * S, L.coreBotY - 0.014 * S],
        [L.rGlass + 0.022 * S, L.coreBotY + 0.012 * S],
        [L.rGlass + 0.010 * S, L.coreBotY + 0.022 * S],
        [0, L.coreBotY + 0.022 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cell_lower_manifold', lowerManifoldGeo, matBrass)));
    lowerManifoldGeo.dispose();

    // ---- 2. Borosilicate Containment Glass Sleeve ----
    const glassGeo = makeLatheProfile([
        [0, L.coreBotY + 0.006 * S],
        [L.rGlass, L.coreBotY + 0.006 * S],
        [L.rGlass, L.coreTopY - 0.006 * S],
        [0, L.coreTopY - 0.006 * S]
    ], 24);
    const glassMesh = markNamedPart(makeMesh('cell_containment_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // ---- 3. Spinning Energy Core (`core_pivot`) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreMidY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });

    const halfCoreSpan = L.coreSpanH * 0.5;
    const spineGeo = makeLatheProfile([
        [0, -halfCoreSpan + 0.008 * S],
        [L.rSpine, -halfCoreSpan + 0.008 * S],
        [L.rSpine, halfCoreSpan - 0.008 * S],
        [0, halfCoreSpan - 0.008 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('cell_core_anode_spine', spineGeo, matSteel)));
    spineGeo.dispose();

    const maxPlasmaH = Math.max(0.06 * S, L.coreSpanH - 0.056 * S);
    const plasmaH = maxPlasmaH * chargeLevel;
    const plasmaBotLocalY = -halfCoreSpan + 0.028 * S;
    const plasmaTopLocalY = plasmaBotLocalY + plasmaH;
    const plasmaGeo = makeLatheProfile([
        [0, plasmaBotLocalY],
        [L.rCore * 0.84, plasmaBotLocalY],
        [L.rCore, plasmaBotLocalY + 0.012 * S],
        [L.rCore, Math.max(plasmaBotLocalY + 0.014 * S, plasmaTopLocalY - 0.012 * S)],
        [L.rCore * 0.84, plasmaTopLocalY],
        [0, plasmaTopLocalY]
    ], 18);
    corePivot.add(markNamedPart(makeMesh('cell_plasma_column', plasmaGeo, matCore, false)));
    plasmaGeo.dispose();

    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore + 0.004 * S, -0.007 * S],
        [L.rRing, -0.007 * S],
        [L.rRing, 0.007 * S],
        [L.rCore + 0.004 * S, 0.007 * S]
    ], 18));
    for (let i = 0; i < 3; i++) {
        const yLocal = -halfCoreSpan * 0.48 + i * (halfCoreSpan * 0.48);
        const ring = makeMesh(`cell_induction_ring_${i + 1}`, ringGeo, matBrass);
        ring.position.set(0, yLocal, 0);
        corePivot.add(ring);
    }
    ringGeo.dispose();

    const finGeo = makeRoundedBox(0.010 * S, L.coreSpanH * 0.62, 0.022 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const rFin = L.rCore + 0.010 * S;
        const fin = makeMesh(`cell_core_baffle_${i + 1}`, finGeo, matSteel);
        fin.position.set(Math.sin(ang) * rFin, 0, Math.cos(ang) * rFin);
        fin.rotation.y = ang;
        corePivot.add(fin);
    }
    finGeo.dispose();

    // ---- 4. Upper Manifold Cap, Stepped Crown & Terminals ----
    const upperManifoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.coreTopY - 0.022 * S],
        [L.rGlass + 0.010 * S, L.coreTopY - 0.022 * S],
        [L.rGlass + 0.022 * S, L.coreTopY - 0.012 * S],
        [L.rGlass + 0.022 * S, L.coreTopY + 0.014 * S],
        [0, L.coreTopY + 0.014 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cell_upper_manifold', upperManifoldGeo, matBrass)));
    upperManifoldGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.wTop, L.topH, L.dTop, 0.020 * S, 2, 3.2, 0.94)
    );
    const topCap = markNamedPart(makeMesh('cell_top_cap', topCapGeo, matArmor));
    topCap.position.set(0, L.coreTopY + L.topH * 0.5, 0);
    animGroup.add(topCap);
    topCapGeo.dispose();

    const crownH = 0.022 * S;
    const crownDeckGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.wTop * 0.78, crownH, L.dTop * 0.74, 0.008 * S, 2, 2.8)
    );
    const crownDeck = markNamedPart(makeMesh('cell_crown_deck', crownDeckGeo, matFrame));
    crownDeck.position.set(0, L.totalH + crownH * 0.5 - 0.006 * S, 0);
    animGroup.add(crownDeck);
    crownDeckGeo.dispose();

    const crownTopY = L.totalH + crownH - 0.006 * S;

    const termGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTerm * 1.15, 0],
        [L.rTerm * 1.15, 0.010 * S],
        [L.rTerm * 0.85, 0.014 * S],
        [L.rTerm * 0.85, 0.028 * S],
        [L.rTerm, 0.032 * S],
        [L.rTerm, 0.044 * S],
        [L.rTerm * 0.72, 0.050 * S],
        [0, 0.050 * S]
    ], 14));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const term = markNamedPart(makeMesh(`cell_terminal_${side}`, termGeo, matBrass));
        term.position.set(sgn * L.wTop * 0.24, crownTopY - 0.006 * S, 0);
        animGroup.add(term);
    }
    termGeo.dispose();

    const valveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.024 * S, 0.012 * S],
        [0.016 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 12));
    const valve = makeMesh('cell_pressure_valve', valveGeo, matSteel);
    valve.position.set(0, crownTopY - 0.005 * S, 0);
    animGroup.add(valve);
    valveGeo.dispose();

    // Asymmetric diagnostic status beacon on +X top corner
    const beaconBaseGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.4);
    const beaconBase = makeMesh('cell_beacon_housing', beaconBaseGeo, matFrame);
    beaconBase.position.set(L.wTop * 0.30, crownTopY + 0.004 * S, L.dTop * 0.24);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLensGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const beaconLens = makeMesh('cell_beacon_lens', beaconLensGeo, matCore, false);
    beaconLens.position.set(L.wTop * 0.30, crownTopY + 0.015 * S, L.dTop * 0.24);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    // ---- 5. Front Telemetry Bulkhead (+Z) & Rear Heatsink Spine (-Z) ----
    const frontSpineZ = L.rGlass + 0.022 * S;
    const frontHousingGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.frontPanelW, L.frontPanelH, L.frontPanelD, 0.012 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' })
    );
    const frontHousing = markNamedPart(makeMesh('cell_front_telemetry_housing', frontHousingGeo, matFrame));
    frontHousing.position.set(0, L.coreMidY, frontSpineZ);
    animGroup.add(frontHousing);
    frontHousingGeo.dispose();

    // Bridges anchoring front housing cleanly to base & top caps
    const bridgeGeo = makeRoundedBox(L.frontPanelW * 0.72, L.coreSpanH + 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.6);
    const frontBridge = makeMesh('cell_front_spine_bridge', bridgeGeo, matArmor);
    frontBridge.position.set(0, L.coreMidY, frontSpineZ - 0.010 * S);
    animGroup.add(frontBridge);
    bridgeGeo.dispose();

    mountSurfaceDecal('cell_telemetry_screen', frontHousing, matFrontDecal, [L.frontPanelW * 0.72, L.frontPanelH * 0.78], {
        face: '+z',
        surfaceOffset: 0.0045,
        insideRecess: true,
        recessDepth: 0.007 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Rear heatsink spine (-Z) for back_34 visual richness
    const rearSpineZ = -(L.rGlass + 0.020 * S);
    const rearSpineGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.112 * S, L.coreSpanH + 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.8)
    );
    const rearSpine = markNamedPart(makeMesh('cell_rear_heatsink_spine', rearSpineGeo, matFrame));
    rearSpine.position.set(0, L.coreMidY, rearSpineZ);
    animGroup.add(rearSpine);
    rearSpineGeo.dispose();

    const heatFinGeo = makeRoundedBox(0.096 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const fy = L.coreBotY + L.coreSpanH * (0.20 + i * 0.14);
        const hFin = makeMesh(`cell_rear_cooling_fin_${i + 1}`, heatFinGeo, matSteel);
        hFin.position.set(0, fy, rearSpineZ - 0.015 * S);
        animGroup.add(hFin);
    }
    heatFinGeo.dispose();

    mountSurfaceDecal('cell_rear_hazard_badge', rearSpine, matRearDecal, [0.072 * S, 0.072 * S], {
        face: '-z',
        surfaceOffset: 0.0045,
        offsetUV: [0, L.coreSpanH * 0.24],
        conformToSurface: 'auto',
        parent: animGroup
    });

    // ---- 6. Tertiary Bolts on Cap & Base ----
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
    const boltOffset = L.wTop * 0.37;
    for (const [bx, bz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        const topBolt = makeMesh(`cell_top_bolt_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
        topBolt.position.set(bx * boltOffset, L.totalH + 0.002 * S, bz * boltOffset);
        animGroup.add(topBolt);
    }
    boltGeo.dispose();

    // ---- 7. Conditional Heavy Armor Roll-Cage, Side Latches & Carry Bail ----
    if (L.hasArmorCage) {
        const rStrut = L.rGlass + 0.024 * S;
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const px = Math.cos(ang) * rStrut;
            const pz = Math.sin(ang) * rStrut;
            makeStrutBetween(
                `cell_cage_strut_${i + 1}`,
                [px, L.coreBotY - 0.010 * S, pz],
                [px, L.coreTopY + 0.010 * S, pz],
                L.rCage,
                matSteel,
                { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const latchGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.024 * S, L.coreSpanH * 0.44, 0.056 * S, 0.006 * S, 1, 2.8)
        );
        const latchPinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.068 * S, 8);
        latchPinGeo.rotateX(Math.PI * 0.5);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const latch = markNamedPart(makeMesh(`cell_side_latch_${side}`, latchGeo, matArmor));
            latch.position.set(sgn * (L.wBase * 0.48), L.coreMidY, 0);
            animGroup.add(latch);

            const pin = makeMesh(`cell_latch_pin_${side}`, latchPinGeo, matBrass);
            pin.position.set(sgn * (L.wBase * 0.51), L.coreMidY, 0);
            animGroup.add(pin);

            makeStrutBetween(
                `cell_latch_arm_bot_${side}`,
                [sgn * (L.wBase * 0.44), L.coreBotY - 0.006 * S, 0],
                [sgn * (L.wBase * 0.48), L.coreMidY - L.coreSpanH * 0.16, 0],
                0.009 * S,
                matFrame,
                { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `cell_latch_arm_top_${side}`,
                [sgn * (L.wTop * 0.44), L.coreTopY + 0.006 * S, 0],
                [sgn * (L.wBase * 0.48), L.coreMidY + L.coreSpanH * 0.16, 0],
                0.009 * S,
                matFrame,
                { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
            );
        }
        latchGeo.dispose();
        latchPinGeo.dispose();

        // Top U-shaped tubular carry bail arched cleanly above terminals
        const bailHalfW = L.wTop * 0.44;
        const bailBaseY = L.coreTopY + L.topH * 0.62;
        const bailPeakY = crownTopY + 0.078 * S;
        const bailGeo = makeTaperedTube([
            [-bailHalfW, bailBaseY, 0],
            [-bailHalfW * 1.04, crownTopY + 0.036 * S, 0],
            [-bailHalfW * 0.68, bailPeakY, 0],
            [0, bailPeakY + 0.008 * S, 0],
            [bailHalfW * 0.68, bailPeakY, 0],
            [bailHalfW * 1.04, crownTopY + 0.036 * S, 0],
            [bailHalfW, bailBaseY, 0]
        ], 0.011 * S, 18, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('cell_carry_bail', bailGeo, matSteel)));
        bailGeo.dispose();

        const gripSleeveGeo = makeRoundedBox(bailHalfW * 0.72, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.6);
        const gripSleeve = makeMesh('cell_carry_grip_sleeve', gripSleeveGeo, matFrame);
        gripSleeve.position.set(0, bailPeakY + 0.008 * S, 0);
        animGroup.add(gripSleeve);
        gripSleeveGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Physics Collider ----
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_mech_power_cell',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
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