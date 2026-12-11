// Asset: light_flux_pauldron | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated sci-fi/arcane shoulder pauldron with hinged flux cowl, sliding heat-sink fins, and glowing prism core.
// Rig: hinge_mechanism | Pivot: attach-point (locked) | 4-View Polish: front_34, back_34, top_down, night.

export const meta = {
    id: 'light_flux_pauldron',
    name: 'Light Flux Pauldron',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_shoulder', 'articulated_flux_vent', 'glowing_core'],
    sceneTags: ['pauldron', 'armor', 'wearable', 'scifi', 'light_flux', 'shoulder_guard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_aegis', options: ['solar_aegis', 'photon_cobalt', 'void_prism'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasGorgetFin: { type: 'boolean', group: 'structure', default: true },
        lameCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solar Aegis Guard',
            values: { colorway: 'solar_aegis', pauldronsTier: 2, openAmount: 0.2, hasGorgetFin: true, lameCount: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Light Guard',
            values: { colorway: 'solar_aegis', pauldronsTier: 1, openAmount: 0.0, hasGorgetFin: false, lameCount: 1, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Cobalt Bastion Max',
            values: { colorway: 'photon_cobalt', pauldronsTier: 3, openAmount: 0.6, hasGorgetFin: true, lameCount: 2, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Void Prism Overdrive',
            values: { colorway: 'void_prism', pauldronsTier: 2, openAmount: 0.8, hasGorgetFin: true, lameCount: 2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sleek Heavy Mantle',
            values: { colorway: 'photon_cobalt', pauldronsTier: 3, openAmount: 0.4, hasGorgetFin: false, lameCount: 2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['light_flux_helm', 'light_flux_gauntlet', 'photon_aegis_shield', 'solar_flux_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCurvedPatch, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_aegis', 'photon_cobalt', 'void_prism'], 'solar_aegis');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const hasGorgetFin = options.hasGorgetFin !== undefined ? Boolean(options.hasGorgetFin) : true;
    const lameCount = clampInt(options.lameCount, 1, 2, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, openAmount, hasGorgetFin, lameCount, nightMode, scale: S });

    const PALETTES = {
        solar_aegis: {
            primary: '#EDE9DF',
            trim: '#D4A24C',
            chassis: '#3A414A',
            strap: '#5A3A22',
            glass: '#BCEEFF',
            core: '#00E5FF',
            crestBg: '#27313D'
        },
        photon_cobalt: {
            primary: '#2F6FD6',
            trim: '#B8C4D0',
            chassis: '#2C333E',
            strap: '#3D352E',
            glass: '#9BE4FF',
            core: '#FF9E2C',
            crestBg: '#1C2C46'
        },
        void_prism: {
            primary: '#353B48',
            trim: '#C99A49',
            chassis: '#22262E',
            strap: '#443238',
            glass: '#F0B6D5',
            core: '#FF3B6B',
            crestBg: '#1B1824'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_aegis;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const tierMul = 0.88 + pauldronsTier * 0.11;
    const L = strictLayout({
        S,
        tierMul,
        shellW: 0.28 * S * tierMul,
        shellH: 0.21 * S * tierMul,
        shellD: 0.27 * S * tierMul,
        linerR: Math.max(0.085 * S, (clr.collarHalfW || 0.22) * 0.42 * S),
        bayW: 0.15 * S * tierMul,
        bayH: 0.044 * S,
        bayD: 0.16 * S * tierMul,
        hoodHingeY: 0.112 * S * tierMul,
        hoodHingeZ: -0.072 * S * tierMul,
        ventStroke: 0.042 * S,
        lameHingeX: 0.118 * S * tierMul,
        lameHingeY: -0.012 * S * tierMul,
        lameW: 0.21 * S * tierMul,
        lameH: 0.105 * S * tierMul,
        rCore: 0.036 * S * tierMul,
        rRivet: 0.009 * S,
        rConduit: 0.011 * S,
        rCell: 0.022 * S
    });

    const matPrimary = makeMat('mat_pauldron_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.42,
        metalness: 0.08,
        hdrClearcoat: 0.36,
        hdrClearcoatRoughness: 0.22,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pauldron_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matChassis = makeMat('mat_pauldron_chassis', 'metal_hardware', {
        color: pal.chassis,
        roughness: 0.54,
        metalness: 0.44,
        hdrMetalness: 0.72,
        microTexture: true,
        microKind: 'carbon_weave'
    });
    const matStrap = makeMat('mat_pauldron_strap', 'cloth_accent', {
        color: pal.strap,
        roughness: 0.78,
        metalness: 0.03,
        microTexture: true,
        microKind: 'leather'
    });
    const matGlass = makeMat('mat_flux_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_flux_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.34,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.34,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_flux_halo', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.04,
        transparent: true,
        opacity: nightMode ? 0.42 : 0.22,
        side: THREE.FrontSide,
        depthWrite: false,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.2] });

    const matCrestDecal = makeCanvasDecal('mat_flux_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;

        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.68, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.52);
        ctx.lineTo(cx + rad * 0.30, cy);
        ctx.lineTo(cx, cy + rad * 0.52);
        ctx.lineTo(cx - rad * 0.30, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.24);
        ctx.lineTo(cx + rad * 0.13, cy);
        ctx.lineTo(cx, cy + rad * 0.24);
        ctx.lineTo(cx - rad * 0.13, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.trim;
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FX-09', cx, cy + rad * 0.72, w * 0.48);
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.22,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 0.65 : 0.14,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.14,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_aegis;
        if (matByName.mat_pauldron_primary) matByName.mat_pauldron_primary.color.set(p.primary);
        if (matByName.mat_pauldron_trim) matByName.mat_pauldron_trim.color.set(p.trim);
        if (matByName.mat_pauldron_chassis) matByName.mat_pauldron_chassis.color.set(p.chassis);
        if (matByName.mat_pauldron_strap) matByName.mat_pauldron_strap.color.set(p.strap);
        if (matByName.mat_flux_glass) matByName.mat_flux_glass.color.set(p.glass);
        if (matByName.mat_flux_core) {
            matByName.mat_flux_core.color.set(p.core);
            setDayEmissive(matByName.mat_flux_core, p.core, 0.34);
            setNightEmissive(matByName.mat_flux_core, p.core, 1.45);
        }
        if (matByName.mat_flux_halo) {
            matByName.mat_flux_halo.color.set(p.core);
            matByName.mat_flux_halo.opacity = applied.nightMode ? 0.42 : 0.22;
            setDayEmissive(matByName.mat_flux_halo, p.core, 0.25);
            setNightEmissive(matByName.mat_flux_halo, p.core, 1.15);
        }
        if (matByName.mat_flux_crest_decal) {
            setDayEmissive(matByName.mat_flux_crest_decal, p.core, 0.14);
            setNightEmissive(matByName.mat_flux_crest_decal, p.core, 0.65);
        }
    });

    // ---- 1. Primary Shoulder Cradle & Inner Liner (Anchored at attach-point [0, 0, 0]) ----
    const cradleGeo = makeCurvedPatch(L.shellW * 0.86, L.shellD * 0.86, 0.026 * S, 0.068 * S, 0.056 * S, { segX: 12, segY: 12, oval: 0.72 });
    const innerCradle = markNamedPart(makeMesh('pauldron_inner_cradle', cradleGeo, matChassis));
    innerCradle.rotation.x = -Math.PI * 0.5;
    innerCradle.position.set(0.008 * S, 0.036 * S, 0);
    animGroup.add(innerCradle);

    const mountHub = makeMesh('pauldron_mount_hub', makeRoundedBox(0.11 * S, 0.038 * S, 0.12 * S, 0.012 * S, 2, 2.4), matChassis);
    mountHub.position.set(-0.025 * S, 0.016 * S, 0);
    animGroup.add(mountHub);

    // ---- 2. Main Sculpted Armor Carapace & Perimeter Trim ----
    const carapaceGeo = makeCurvedPatch(L.shellW, L.shellD, 0.034 * S, 0.082 * S, 0.064 * S, { segX: 14, segY: 14, oval: 0.68 });
    const carapaceMain = markNamedPart(makeMesh('pauldron_carapace_main', carapaceGeo, matPrimary));
    carapaceMain.rotation.x = -Math.PI * 0.5;
    carapaceMain.position.set(0.016 * S, 0.066 * S * L.tierMul, 0);
    animGroup.add(carapaceMain);

    const frontTrimPts = [
        [-L.shellW * 0.44, 0.036 * S, L.shellD * 0.34],
        [-L.shellW * 0.18, 0.066 * S * L.tierMul, L.shellD * 0.43],
        [L.shellW * 0.18, 0.064 * S * L.tierMul, L.shellD * 0.42],
        [L.shellW * 0.44, 0.026 * S, L.shellD * 0.32]
    ];
    const frontRimTrim = makeMesh('pauldron_rim_front', makeTaperedTube(frontTrimPts, [0.012 * S, 0.016 * S, 0.016 * S, 0.012 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matTrim);
    animGroup.add(frontRimTrim);

    const rearTrimPts = [
        [-L.shellW * 0.44, 0.036 * S, -L.shellD * 0.34],
        [-L.shellW * 0.18, 0.066 * S * L.tierMul, -L.shellD * 0.43],
        [L.shellW * 0.18, 0.064 * S * L.tierMul, -L.shellD * 0.42],
        [L.shellW * 0.44, 0.026 * S, -L.shellD * 0.32]
    ];
    const rearRimTrim = makeMesh('pauldron_rim_rear', makeTaperedTube(rearTrimPts, [0.012 * S, 0.016 * S, 0.016 * S, 0.012 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matTrim);
    animGroup.add(rearRimTrim);

    // Sculpted side armor cheek bolsters (front +Z and rear -Z)
    for (const [idx, zSign] of [[0, 1], [1, -1]]) {
        const tag = zSign > 0 ? 'front' : 'rear';
        const bolster = makeMesh(
            `pauldron_bolster_${tag}`,
            makeRoundedBox(L.shellW * 0.56, 0.056 * S, 0.048 * S, 0.014 * S, 2, 2.5, 0.88),
            matPrimary
        );
        bolster.position.set(0.02 * S, 0.042 * S * L.tierMul, zSign * (L.shellD * 0.33));
        bolster.rotation.x = zSign * 0.34;
        animGroup.add(bolster);

        const accentStrip = makeMesh(
            `pauldron_flux_strip_${tag}`,
            makeRoundedBox(L.shellW * 0.32, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.2),
            matCore,
            false
        );
        accentStrip.position.set(0.02 * S, 0.046 * S * L.tierMul, zSign * (L.shellD * 0.358));
        accentStrip.rotation.x = zSign * 0.34;
        animGroup.add(accentStrip);
    }

    // ---- 3. Recessed Dorsal Flux Chamber & Rotating Energy Core (`core_pivot`) ----
    const fluxBay = markNamedPart(makeMesh(
        'flux_emitter_bay',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.022 * S, 0.026 * S, 0.008 * S, { face: '+y' }),
        matChassis
    ));
    fluxBay.position.set(0.01 * S, 0.092 * S * L.tierMul, 0);
    animGroup.add(fluxBay);

    const bayBezel = makeMesh(
        'flux_bay_bezel',
        makeRoundedBox(L.bayW + 0.022 * S, 0.018 * S, L.bayD + 0.022 * S, 0.008 * S, 2, 2.4),
        matTrim
    );
    bayBezel.position.set(0.01 * S, 0.080 * S * L.tierMul, 0);
    animGroup.add(bayBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.01 * S, 0.106 * S * L.tierMul, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 1.2 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16, 0.55);
    const coreVol = makeVolumetricShellPair('flux_prism_core', coreGeo, matCore, matHalo, { coreScale: 0.84, gltfSafeOpaqueCore: true });
    corePivot.add(coreVol.group);

    const ringGeo = makeLatheProfile([
        [L.rCore * 1.18, -0.007 * S],
        [L.rCore * 1.48, -0.005 * S],
        [L.rCore * 1.54, 0],
        [L.rCore * 1.48, 0.005 * S],
        [L.rCore * 1.18, 0.007 * S],
        [L.rCore * 1.18, -0.007 * S]
    ], 20);
    const fluxRing = makeMesh('flux_containment_ring', ringGeo, matTrim);
    fluxRing.rotation.x = 0.22;
    corePivot.add(fluxRing);

    const corePedestal = makeMesh(
        'flux_core_pedestal',
        makeLatheProfile([
            [0, -0.022 * S],
            [L.rCore * 1.15, -0.022 * S],
            [L.rCore * 0.92, -0.004 * S],
            [L.rCore * 0.55, 0.004 * S],
            [0, 0.004 * S]
        ], 16),
        matChassis
    );
    corePedestal.position.set(0.01 * S, 0.094 * S * L.tierMul, 0);
    animGroup.add(corePedestal);

    // ---- 4. Prismatic Sliding Heat-Sink Fins (`vent_slide_pivot`) ----
    const ventSlidePivot = markNamedPart(mountPivotAtLocal('vent_slide_pivot', animGroup, [0.01 * S, 0.092 * S * L.tierMul, 0], {
        role: 'vent_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.ventStroke] },
        defaultOpenRatio: openAmount
    }));
    const ventSlideOffset = makeOffsetGroup(ventSlidePivot, 'vent_slide_offset', { rot: [0, 0, 0], pos: [0, openAmount * L.ventStroke, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const finPlate = makeMesh(
            `flux_heatsink_fin_${tag}`,
            makeRoundedBox(0.018 * S, 0.052 * S, L.bayD * 0.72, 0.005 * S, 2, 2.3),
            matTrim
        );
        finPlate.position.set(sgn * (L.bayW * 0.38), 0.016 * S, 0);
        finPlate.rotation.z = -sgn * 0.16;
        ventSlideOffset.add(finPlate);

        const finGlow = makeMesh(
            `flux_heatsink_glow_${tag}`,
            makeRoundedBox(0.008 * S, 0.036 * S, L.bayD * 0.56, 0.003 * S, 2, 2.2),
            matCore,
            false
        );
        finGlow.position.set(sgn * (L.bayW * 0.34), 0.016 * S, 0);
        finGlow.rotation.z = -sgn * 0.16;
        ventSlideOffset.add(finGlow);
    }

    // ---- 5. Hinged Upper Flux Emitter Cowl (`lid_pivot` at upper-rear rim Z <= baseCenter.z) ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0.01 * S, L.hoodHingeY, L.hoodHingeZ], {
        role: 'emitter_hood',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.72, 0, 0] });

    const hingeKnuckle = makeMesh(
        'lid_hinge_knuckle',
        makeLatheProfile([
            [0, -0.052 * S],
            [0.016 * S, -0.052 * S],
            [0.018 * S, -0.032 * S],
            [0.015 * S, 0],
            [0.018 * S, 0.032 * S],
            [0.016 * S, 0.052 * S],
            [0, 0.052 * S]
        ], 14),
        matTrim
    );
    hingeKnuckle.rotation.z = Math.PI * 0.5;
    lidOpenOffset.add(hingeKnuckle);

    const hoodProfile = [
        [-L.bayW * 0.46, 0],
        [-L.bayW * 0.54, 0.022 * S],
        [-L.bayW * 0.28, 0.044 * S],
        [L.bayW * 0.28, 0.044 * S],
        [L.bayW * 0.54, 0.022 * S],
        [L.bayW * 0.46, 0]
    ];
    const hoodShell = markNamedPart(makeMesh(
        'flux_emitter_hood',
        makeBeveledExtrude(hoodProfile, L.bayD * 1.06, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }),
        matPrimary
    ));
    hoodShell.position.set(0, 0.004 * S, L.bayD * 0.50);
    lidOpenOffset.add(hoodShell);

    const hoodCrest = makeMesh(
        'flux_hood_crest',
        makeRoundedBox(0.032 * S, 0.024 * S, L.bayD * 0.94, 0.008 * S, 2, 2.5),
        matTrim
    );
    hoodCrest.position.set(0, 0.048 * S, L.bayD * 0.49);
    lidOpenOffset.add(hoodCrest);

    const hoodGlass = makeMesh(
        'flux_hood_lens',
        makeRoundedBox(L.bayW * 0.58, 0.016 * S, L.bayD * 0.62, 0.006 * S, 2, 2.3),
        matGlass,
        false
    );
    hoodGlass.position.set(0, 0.038 * S, L.bayD * 0.52);
    lidOpenOffset.add(hoodGlass);

    // ---- 6. Articulated Lower Shoulder Lames (`lame_lower_pivot`) ----
    const lamePivot = markNamedPart(mountPivotAtLocal('lame_lower_pivot', animGroup, [L.lameHingeX, L.lameHingeY, 0], {
        role: 'armor_lame',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-10, 35] },
        defaultOpenRatio: openAmount
    }));
    const lameOffset = makeOffsetGroup(lamePivot, 'lame_lower_offset', { rot: [0, 0, openAmount * 0.26] });

    const lamePlateGeo = makeCurvedPatch(L.lameW, L.lameH, 0.024 * S, 0.044 * S, 0.014 * S, { segX: 12, segY: 8, oval: 0.35 });
    const lameUpper = markNamedPart(makeMesh('lame_plate_upper', lamePlateGeo, matPrimary));
    lameUpper.rotation.y = Math.PI * 0.5;
    lameUpper.rotation.z = -0.18;
    lameUpper.position.set(0.026 * S, -L.lameH * 0.42, 0);
    lameOffset.add(lameUpper);

    const lameTrim = makeMesh(
        'lame_upper_trim',
        makeRoundedBox(0.022 * S, 0.018 * S, L.lameW * 0.96, 0.005 * S, 2, 2.4),
        matTrim
    );
    lameTrim.position.set(0.036 * S, -L.lameH * 0.86, 0);
    lameOffset.add(lameTrim);

    // Circular crest medallion mounted on upper lame outer face
    const medallionHost = makeMesh(
        'lame_medallion_pad',
        makeLatheProfile([
            [0, -0.008 * S],
            [0.040 * S, -0.008 * S],
            [0.042 * S, 0.002 * S],
            [0.036 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 20),
        matTrim
    );
    medallionHost.rotation.z = -Math.PI * 0.5;
    medallionHost.position.set(0.040 * S, -L.lameH * 0.40, 0);
    lameOffset.add(medallionHost);

    mountSurfaceDecal('pauldron_crest_decal', medallionHost, matCrestDecal, [0.062 * S, 0.062 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: medallionHost
    });

    if (lameCount >= 2) {
        const lameLowerGeo = makeCurvedPatch(L.lameW * 0.86, L.lameH * 0.88, 0.022 * S, 0.036 * S, 0.012 * S, { segX: 10, segY: 8, oval: 0.35 });
        const lameLower = markNamedPart(makeMesh('lame_plate_lower', lameLowerGeo, matChassis));
        lameLower.rotation.y = Math.PI * 0.5;
        lameLower.rotation.z = -0.08;
        lameLower.position.set(0.016 * S, -L.lameH * 1.24, 0);
        lameOffset.add(lameLower);

        const lowerEdgeTrim = makeMesh(
            'lame_lower_trim',
            makeRoundedBox(0.020 * S, 0.016 * S, L.lameW * 0.80, 0.005 * S, 2, 2.3),
            matTrim
        );
        lowerEdgeTrim.position.set(0.022 * S, -L.lameH * 1.64, 0);
        lameOffset.add(lowerEdgeTrim);

        for (const zSgn of [-1, 1]) {
            makeStrutBetween(
                `lame_link_strap_${zSgn > 0 ? 'f' : 'r'}`,
                [0.022 * S, -L.lameH * 0.78, zSgn * L.lameW * 0.28],
                [0.018 * S, -L.lameH * 1.05, zSgn * L.lameW * 0.26],
                0.008 * S,
                matStrap,
                { embed: 0.010 * S, parent: lameOffset }
            );
        }
    }

    // ---- 7. Asymmetric Medial Gorget Deflector Fin (`hasGorgetFin` structure knob) ----
    if (hasGorgetFin) {
        const finPts = [
            [0, 0],
            [0.032 * S, 0.006 * S],
            [0.044 * S, 0.095 * S * L.tierMul],
            [0.016 * S, 0.145 * S * L.tierMul],
            [-0.012 * S, 0.118 * S * L.tierMul],
            [-0.014 * S, 0.012 * S]
        ];
        const gorgetFin = markNamedPart(makeMesh(
            'pauldron_gorget_fin',
            makeBeveledExtrude(finPts, L.shellD * 0.62, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }),
            matPrimary
        ));
        gorgetFin.position.set(-L.shellW * 0.42, 0.048 * S * L.tierMul, -0.008 * S);
        gorgetFin.rotation.z = 0.24;
        animGroup.add(gorgetFin);

        const gorgetEdge = makeMesh(
            'pauldron_gorget_edge',
            makeRoundedBox(0.016 * S, 0.112 * S * L.tierMul, 0.022 * S, 0.005 * S, 2, 2.3),
            matTrim
        );
        gorgetEdge.position.set(-L.shellW * 0.44, 0.118 * S * L.tierMul, L.shellD * 0.28);
        gorgetEdge.rotation.z = 0.24;
        animGroup.add(gorgetEdge);

        const gorgetGlow = makeMesh(
            'pauldron_gorget_glow',
            makeRoundedBox(0.010 * S, 0.088 * S * L.tierMul, 0.012 * S, 0.003 * S, 2, 2.2),
            matCore,
            false
        );
        gorgetGlow.position.set(-L.shellW * 0.40, 0.116 * S * L.tierMul, L.shellD * 0.285);
        gorgetGlow.rotation.z = 0.24;
        animGroup.add(gorgetGlow);

        for (const zSgn of [-1, 1]) {
            makeStrutBetween(
                `gorget_brace_${zSgn > 0 ? 'f' : 'r'}`,
                [-L.shellW * 0.36, 0.088 * S * L.tierMul, zSgn * 0.055 * S],
                [-L.shellW * 0.20, 0.072 * S * L.tierMul, zSgn * 0.062 * S],
                0.009 * S,
                matChassis,
                { embed: 0.012 * S, parent: animGroup }
            );
        }
    }

    // ---- 8. Back-3/4 Power Manifold, Flux Cell & Braided Conduits ----
    const rearManifold = markNamedPart(makeMesh(
        'rear_power_manifold',
        makeRecessedPanel(0.11 * S, 0.068 * S, 0.044 * S, 0.014 * S, 0.016 * S, 0.006 * S, { face: '-z' }),
        matChassis
    ));
    rearManifold.position.set(-0.018 * S, 0.054 * S * L.tierMul, -L.shellD * 0.40);
    animGroup.add(rearManifold);

    const fluxCell = makeMesh(
        'rear_flux_cell',
        makeLatheProfile([
            [0, -0.046 * S],
            [L.rCell * 0.92, -0.046 * S],
            [L.rCell, -0.036 * S],
            [L.rCell, 0.036 * S],
            [L.rCell * 0.92, 0.046 * S],
            [0, 0.046 * S]
        ], 16),
        matTrim
    );
    fluxCell.rotation.z = Math.PI * 0.5;
    fluxCell.position.set(0.058 * S, 0.048 * S * L.tierMul, -L.shellD * 0.39);
    animGroup.add(fluxCell);

    const cellCoreBand = makeMesh(
        'rear_flux_cell_band',
        makeLatheProfile([
            [0, -0.018 * S],
            [L.rCell * 1.08, -0.018 * S],
            [L.rCell * 1.08, 0.018 * S],
            [0, 0.018 * S]
        ], 16),
        matCore,
        false
    );
    cellCoreBand.rotation.z = Math.PI * 0.5;
    cellCoreBand.position.set(0.058 * S, 0.048 * S * L.tierMul, -L.shellD * 0.39);
    animGroup.add(cellCoreBand);

    const conduitPtsL = [
        [-0.038 * S, 0.062 * S * L.tierMul, -L.shellD * 0.38],
        [-0.072 * S, 0.092 * S * L.tierMul, -L.shellD * 0.24],
        [-0.056 * S, 0.096 * S * L.tierMul, -L.bayD * 0.25]
    ];
    const conduitPtsR = [
        [0.058 * S, 0.058 * S * L.tierMul, -L.shellD * 0.36],
        [0.094 * S, 0.088 * S * L.tierMul, -L.shellD * 0.22],
        [0.072 * S, 0.096 * S * L.tierMul, -L.bayD * 0.22]
    ];
    animGroup.add(makeMesh('flux_conduit_l', makeTaperedTube(conduitPtsL, L.rConduit, 12, 8), matChassis));
    animGroup.add(makeMesh('flux_conduit_r', makeTaperedTube(conduitPtsR, L.rConduit, 12, 8), matChassis));

    // ---- 9. Retention Harness Straps & Chunky 1.5x Rivets ----
    const strapPts = [
        [-L.shellW * 0.36, 0.018 * S, L.shellD * 0.24],
        [-L.shellW * 0.44, -0.046 * S, L.shellD * 0.12],
        [-L.shellW * 0.44, -0.046 * S, -L.shellD * 0.12],
        [-L.shellW * 0.36, 0.018 * S, -L.shellD * 0.24]
    ];
    animGroup.add(makeMesh('pauldron_cinch_strap', makeTaperedTube(strapPts, 0.013 * S, 14, 8, { profile: 'strap', aspect: 0.42 }), matStrap));

    const strapBuckle = makeMesh('pauldron_strap_buckle', makeRoundedBox(0.024 * S, 0.032 * S, 0.042 * S, 0.006 * S, 2, 2.3), matTrim);
    strapBuckle.position.set(-L.shellW * 0.44, -0.046 * S, 0);
    animGroup.add(strapBuckle);

    const rivetCoords = [
        [-L.shellW * 0.34, 0.054 * S * L.tierMul, L.shellD * 0.36],
        [L.shellW * 0.34, 0.048 * S * L.tierMul, L.shellD * 0.35],
        [-L.shellW * 0.34, 0.054 * S * L.tierMul, -L.shellD * 0.36],
        [L.shellW * 0.34, 0.048 * S * L.tierMul, -L.shellD * 0.35]
    ];
    for (const [idx, pt] of rivetCoords.entries()) {
        const rivet = makeMesh(`pauldron_rivet_${idx + 1}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.014 * S, 6), matTrim);
        rivet.position.set(pt[0], pt[1], pt[2]);
        rivet.rotation.x = pt[2] > 0 ? 0.36 : -0.36;
        animGroup.add(rivet);
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('thruster_fx', corePivot, [0, 0.048 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addCollider({
        name: 'col_pauldron_main',
        type: 'box',
        parentNode: animGroup,
        center: [0.01 * S, 0.06 * S * L.tierMul, 0],
        halfExtents: [L.shellW * 0.54, 0.095 * S * L.tierMul, L.shellD * 0.52],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pauldron_hood',
        type: 'box',
        parentNode: lidPivot,
        center: [0, 0.026 * S, L.bayD * 0.48],
        halfExtents: [L.bayW * 0.55, 0.032 * S, L.bayD * 0.54],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pauldron_lame',
        type: 'box',
        parentNode: lamePivot,
        center: [0.024 * S, -L.lameH * (lameCount >= 2 ? 0.85 : 0.45), 0],
        halfExtents: [0.042 * S, L.lameH * (lameCount >= 2 ? 0.90 : 0.52), L.lameW * 0.50],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}