// Asset: rackmount_audio_patchbay | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// 19-inch studio rackmount audio patchbay with TRS jack matrix, catenary braided patch cables,
// top-hinged PCB normaling hatch (lid_pivot), sliding cable-tray drawer (prismatic_slide), and rear XLR/DB25 breakout.

export const meta = {
    id: 'rackmount_audio_patchbay',
    name: 'Rackmount Audio Patchbay',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_audio_routing', 'openable_service_hatch', 'sliding_cable_tray', 'surface_placement'],
    sceneTags: ['audio', 'patchbay', 'rackmount', 'studio', 'music', 'hardware', 'creator_studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_obsidian', options: ['studio_obsidian', 'vintage_silver', 'warm_walnut_rack'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackUnits: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        patchCableCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '2U Studio Obsidian',
            values: { colorway: 'studio_obsidian', accentColor: '', rackUnits: 2, patchCableCount: 4, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: '1U Compact Silver',
            values: { colorway: 'vintage_silver', accentColor: '', rackUnits: 1, patchCableCount: 0, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: '4U Walnut Master Bay',
            values: { colorway: 'warm_walnut_rack', accentColor: '', rackUnits: 4, patchCableCount: 6, openAmount: 0.6, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Late Night Signal Active',
            values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', rackUnits: 2, patchCableCount: 4, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: '3U Silver Half-Patched',
            values: { colorway: 'vintage_silver', accentColor: '#FF9E2C', rackUnits: 3, patchCableCount: 2, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['studio_mixing_console', 'rackmount_tube_compressor', 'studio_monitor_speaker', 'podcast_boom_arm_mic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_obsidian', 'vintage_silver', 'warm_walnut_rack'], 'studio_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackUnits = clampInt(options.rackUnits, 1, 4, 2);
    const patchCableCount = clampInt(options.patchCableCount, 0, 6, 4);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, rackUnits, patchCableCount, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_obsidian: {
            chassis: '#2C313A', faceplate: '#22262E', cheek: '#3A414C', steel: '#C2CDD8',
            brass: '#D4A24C', rubber: '#1F2329', cableA: '#C93B4B', cableB: '#2F6FD6',
            pcb: '#265E42', scribbleBg: '#F4F1E8', glow: '#00E5FF', peak: '#FF9E2C'
        },
        vintage_silver: {
            chassis: '#525964', faceplate: '#B8C4D0', cheek: '#3A414A', steel: '#D8E0E8',
            brass: '#D4A24C', rubber: '#262A32', cableA: '#E07A2E', cableB: '#2E7D6B',
            pcb: '#2C6A4E', scribbleBg: '#FFF8EB', glow: '#38E89E', peak: '#FF5252'
        },
        warm_walnut_rack: {
            chassis: '#32363E', faceplate: '#282C34', cheek: '#8A5A32', steel: '#C8D0D8',
            brass: '#DFB054', rubber: '#23201E', cableA: '#C93B4B', cableB: '#D4A24C',
            pcb: '#24583D', scribbleBg: '#F7EFE0', glow: '#FF9E2C', peak: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isWoodCheek = colorway === 'warm_walnut_rack';
    const sm = roleProfile.smoothness || 2.55;

    const unitHVal = 0.068 * S;
    const baseTrayHVal = 0.038 * S;
    const footHVal = 0.016 * S;
    const upperHVal = unitHVal * rackUnits;
    const chassisDVal = 0.30 * S;
    const faceThickVal = 0.020 * S;

    const L = strictLayout({
        S, rackUnits, patchCableCount, openAmount,
        faceW: 0.54 * S,
        chassisW: 0.46 * S,
        chassisD: chassisDVal,
        unitH: unitHVal,
        baseTrayH: baseTrayHVal,
        footH: footHVal,
        upperH: upperHVal,
        totalBodyH: upperHVal + baseTrayHVal,
        chassisBottomY: footHVal,
        upperBottomY: footHVal + baseTrayHVal,
        chassisTopY: footHVal + baseTrayHVal + upperHVal,
        faceThick: faceThickVal,
        earW: 0.04 * S,
        chassisFrontZ: chassisDVal * 0.5,
        chassisBackZ: -chassisDVal * 0.5,
        faceZ: chassisDVal * 0.5 + faceThickVal * 0.5,
        trayW: 0.36 * S,
        trayH: 0.026 * S,
        trayD: 0.22 * S,
        trayStroke: 0.14 * S,
        trayY: footHVal + baseTrayHVal * 0.5,
        hatchW: 0.42 * S,
        hatchD: 0.24 * S,
        hatchThick: 0.014 * S,
        hatchHingeZ: -chassisDVal * 0.5 + 0.03 * S,
        rFoot: 0.022 * S,
        rJack: 0.0085 * S,
        rPlug: 0.0095 * S,
        rKnob: 0.014 * S,
        rCable: 0.0048 * S
    });

    const matChassis = makeMat('mat_patch_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matFace = makeMat('mat_patch_faceplate', 'secondary_trim', {
        color: pal.faceplate, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.76, microKind: 'metal'
    });
    const matCheek = makeMat('mat_patch_cheek', isWoodCheek ? 'wood_natural' : 'secondary_trim', {
        color: pal.cheek, roughness: isWoodCheek ? 0.72 : 0.44, metalness: isWoodCheek ? 0.02 : 0.34,
        hdrMetalness: isWoodCheek ? 0.02 : 0.68, microKind: isWoodCheek ? 'wood' : 'panel_lines'
    });
    const matSteel = makeMat('mat_patch_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_patch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matRubber = makeMat('mat_patch_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matCableA = makeMat('mat_patch_cable_a', 'cloth_accent', {
        color: pal.cableA, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matCableB = makeMat('mat_patch_cable_b', 'cloth_accent', {
        color: pal.cableB, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matPcb = makeMat('mat_patch_pcb', 'stone_mineral', {
        color: pal.pcb, roughness: 0.60, metalness: 0.08, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_patch_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matLed = makeMat('mat_patch_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLedPeak = makeMat('mat_patch_led_peak', 'emissive_core', {
        color: pal.peak, roughness: 0.14, metalness: 0.05,
        emissive: pal.peak, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.peak, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.peak, nightEmissiveIntensity: 1.45
    });

    const decalScribble = makeCanvasDecal('decal_patch_scribble', (ctx, w, h) => {
        ctx.fillStyle = pal.scribbleBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2A3038';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        const labels = ['01 PRE', '02 COMP', '03 EQ', '04 DYN', '05 REV', '06 DLY', '07 BUS', '08 MST'];
        const colW = (w - 16) / labels.length;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < labels.length; i++) {
            const cx = 8 + colW * (i + 0.5);
            if (i > 0) {
                ctx.beginPath();
                ctx.moveTo(8 + colW * i, 6);
                ctx.lineTo(8 + colW * i, h - 6);
                ctx.strokeStyle = '#9AA2AC';
                ctx.lineWidth = 2;
                ctx.stroke();
            }
            ctx.fillStyle = i % 2 === 0 ? '#C93B4B' : '#2F6FD6';
            ctx.fillRect(8 + colW * i + 4, 8, colW - 8, 12);
            ctx.fillStyle = '#1C2026';
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText(labels[i], cx, h * 0.58, colW - 10);
        }
    }, { width: 512, height: 64, roughness: 0.52, metalness: 0.02, transparent: false });

    const decalRearSpec = makeCanvasDecal('decal_patch_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C2CDD8';
        ctx.lineWidth = 3;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#E8EEF4';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PB-48 STUDIO PATCHBAY · BALANCED TRS/XLR', 20, h * 0.34, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('NORMALED / HALF-NORMALED · 100-240V AC · GND', 20, h * 0.70, w - 40);
    }, { width: 512, height: 96, roughness: 0.45, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_patch_chassis) matByName.mat_patch_chassis.color.set(p.chassis);
        if (matByName.mat_patch_faceplate) matByName.mat_patch_faceplate.color.set(p.faceplate);
        if (matByName.mat_patch_cheek) matByName.mat_patch_cheek.color.set(p.cheek);
        if (matByName.mat_patch_steel) matByName.mat_patch_steel.color.set(p.steel);
        if (matByName.mat_patch_brass) matByName.mat_patch_brass.color.set(p.brass);
        if (matByName.mat_patch_cable_a) matByName.mat_patch_cable_a.color.set(p.cableA);
        if (matByName.mat_patch_cable_b) matByName.mat_patch_cable_b.color.set(p.cableB);
        if (matByName.mat_patch_led) {
            matByName.mat_patch_led.color.set(g);
            setDayEmissive(matByName.mat_patch_led, g, 0.35);
            setNightEmissive(matByName.mat_patch_led, g, 1.65);
        }
        if (matByName.mat_patch_led_peak) {
            matByName.mat_patch_led_peak.color.set(p.peak);
            setDayEmissive(matByName.mat_patch_led_peak, p.peak, 0.25);
            setNightEmissive(matByName.mat_patch_led_peak, p.peak, 1.45);
        }
    });

    // 1. Rubber Isolation Feet (4 corners, watertight lathe)
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.85, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`patch_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.chassisW * 0.5 - 0.055 * S), 0, sz * (L.chassisD * 0.5 - 0.05 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Lower Cable-Tray Base Housing (true recessed front slot for sliding drawer)
    const baseHousing = markNamedPart(makeMesh(
        'patch_base_housing',
        makeRecessedPanel(L.chassisW, L.baseTrayH, L.chassisD, 0.036 * S, L.trayD * 0.85, 0.006 * S, { upAxis: '+z' }),
        matChassis
    ));
    baseHousing.position.set(0, L.trayY, 0);
    animGroup.add(baseHousing);

    // 3. Upper Main Rack Chassis (true upward-opening hollow cavity for internal PCB cards)
    const chassisWall = 0.022 * S;
    const cavityDepth = Math.max(0.036 * S, L.upperH - 0.016 * S);
    const upperChassis = markNamedPart(makeMesh(
        'patch_upper_chassis',
        makeRecessedPanel(L.chassisW, L.upperH, L.chassisD, chassisWall, cavityDepth, 0.007 * S, { upAxis: '+y' }),
        matChassis
    ));
    upperChassis.position.set(0, L.upperBottomY + L.upperH * 0.5, 0);
    animGroup.add(upperChassis);

    // Side Studio Cheek Rails & Ventilation Louver Ribs
    const cheekThick = 0.018 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(
            `patch_side_cheek_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(cheekThick, L.totalBodyH - 0.008 * S, L.chassisD - 0.016 * S, 0.007 * S, 2, sm)),
            matCheek
        ));
        cheek.position.set(sgn * (L.chassisW * 0.5 + cheekThick * 0.35), L.chassisBottomY + L.totalBodyH * 0.5, -0.004 * S);
        animGroup.add(cheek);

        const ventCount = 4;
        for (let v = 0; v < ventCount; v++) {
            const vz = -0.075 * S + v * 0.05 * S;
            const ventRib = makeMesh(
                `patch_side_vent_${tag}_${v}`,
                makeRoundedBox(0.006 * S, L.upperH * 0.52, 0.016 * S, 0.002 * S, 1, 2.5),
                matRubber
            );
            ventRib.position.set(sgn * (L.chassisW * 0.5 + cheekThick * 0.72), L.upperBottomY + L.upperH * 0.5, vz);
            animGroup.add(ventRib);
        }
    }

    // Internal PCB Motherboard, Normaling Routing Cards & DIP Switches (visible when top hatch opens)
    const pcbFloorY = L.upperBottomY + 0.016 * S;
    const mainPcb = markNamedPart(makeMesh(
        'patch_internal_pcb',
        makeRoundedBox(L.chassisW - 0.06 * S, 0.008 * S, L.chassisD - 0.07 * S, 0.003 * S, 1, 2.6),
        matPcb
    ));
    mainPcb.position.set(0, pcbFloorY + 0.004 * S, 0);
    animGroup.add(mainPcb);

    const cardCount = 4;
    const cardH = Math.min(L.upperH * 0.48, 0.055 * S);
    for (let c = 0; c < cardCount; c++) {
        const cx = -0.135 * S + c * 0.09 * S;
        const card = makeMesh(
            `patch_norm_card_${c}`,
            makeRoundedBox(0.012 * S, cardH, L.chassisD - 0.11 * S, 0.003 * S, 1, 2.5),
            matPcb
        );
        card.position.set(cx, pcbFloorY + 0.008 * S + cardH * 0.5, 0.005 * S);
        animGroup.add(card);

        const dipBlock = makeMesh(
            `patch_dip_switch_${c}`,
            makeRoundedBox(0.016 * S, 0.010 * S, 0.036 * S, 0.002 * S, 1, 2.5),
            matCableA
        );
        dipBlock.position.set(cx, pcbFloorY + 0.008 * S + cardH + 0.004 * S, 0.01 * S);
        animGroup.add(dipBlock);
    }
    const busRibbon = makeMesh(
        'patch_internal_ribbon',
        makeRoundedBox(L.chassisW - 0.08 * S, 0.005 * S, 0.028 * S, 0.002 * S, 1, 2.5),
        matSteel
    );
    busRibbon.position.set(0, pcbFloorY + 0.014 * S, -0.065 * S);
    animGroup.add(busRibbon);

    // 4. 19-Inch Front Faceplate, Rack Ears, Bolts & Chunky Pull Handles (+Z)
    const faceplate = markNamedPart(makeMesh(
        'patch_front_faceplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.faceW, L.upperH + 0.010 * S, L.faceThick, 0.007 * S, 2, sm)),
        matFace
    ));
    faceplate.position.set(0, L.upperBottomY + L.upperH * 0.5, L.faceZ);
    animGroup.add(faceplate);

    const bayW = L.chassisW - 0.095 * S;
    const bayH = L.upperH - 0.014 * S;
    const bayX = -0.032 * S;
    const jackBay = markNamedPart(makeMesh(
        'patch_front_jack_bay',
        makeRecessedPanel(bayW, bayH, 0.014 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }),
        matChassis
    ));
    jackBay.position.set(bayX, L.upperBottomY + L.upperH * 0.5, L.faceZ + L.faceThick * 0.5 - 0.002 * S);
    animGroup.add(jackBay);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.0075 * S, 0], [0.0075 * S, 0.004 * S], [0.0055 * S, 0.009 * S], [0, 0.009 * S]
    ], 8);
    const earSlotGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.004 * S, 0.003 * S, 1, 2.5);
    const earOuterX = L.faceW * 0.5 - 0.020 * S;
    const handleX = L.faceW * 0.5 - 0.036 * S;
    const boltOffsetY = Math.min(L.upperH * 0.32, 0.048 * S);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const sy of [-1, 1]) {
            const by = L.upperBottomY + L.upperH * 0.5 + sy * boltOffsetY;
            const slot = makeMesh(`patch_ear_washer_${tag}_${sy > 0 ? 't' : 'b'}`, earSlotGeo, matRubber);
            slot.position.set(sgn * earOuterX, by, L.faceZ + L.faceThick * 0.5 + 0.001 * S);
            const bolt = makeMesh(`patch_ear_bolt_${tag}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(sgn * earOuterX, by, L.faceZ + L.faceThick * 0.5 + 0.002 * S);
            animGroup.add(slot, bolt);
        }

        const hHalfY = Math.max(0.018 * S, Math.min(L.upperH * 0.34, 0.065 * S));
        const hMidY = L.upperBottomY + L.upperH * 0.5;
        const hBaseZ = L.faceZ + L.faceThick * 0.5 - 0.006 * S;
        const hOutZ = L.faceZ + L.faceThick * 0.5 + 0.036 * S;
        const handleGeo = makeTaperedTube([
            [sgn * handleX, hMidY - hHalfY, hBaseZ],
            [sgn * handleX, hMidY - hHalfY, hOutZ],
            [sgn * handleX, hMidY + hHalfY, hOutZ],
            [sgn * handleX, hMidY + hHalfY, hBaseZ]
        ], 0.0062 * S, 10, 8, { profile: 'round' });
        const handleMesh = markNamedPart(makeMesh(`patch_rack_handle_${tag}`, handleGeo, matSteel));
        animGroup.add(handleMesh);
    }
    boltGeo.dispose();
    earSlotGeo.dispose();

    // 5. TRS Jack Matrix (8 columns x 2 rows per Rack Unit) + Scribble-Strip Decals
    const cols = 8;
    const jackFaceZ = L.faceZ + L.faceThick * 0.5 + 0.004 * S;
    const jackNutGeo = makeLatheProfile([
        [0, 0], [L.rJack, 0], [L.rJack, 0.007 * S], [L.rJack * 0.72, 0.011 * S], [0, 0.011 * S]
    ], 8);
    const jackBoreGeo = makeLatheProfile([
        [0, 0], [L.rJack * 0.48, 0], [L.rJack * 0.48, 0.004 * S], [0, 0.004 * S]
    ], 8);

    const jackCoords = [];
    const spanX = bayW - 0.044 * S;
    for (let u = 0; u < rackUnits; u++) {
        const bankCenterY = L.upperBottomY + L.unitH * (u + 0.5);
        const stripH = 0.014 * S;
        const stripMesh = makeMesh(
            `patch_scribble_strip_u${u + 1}`,
            makeRoundedBox(bayW - 0.024 * S, stripH, 0.005 * S, 0.002 * S, 1, 2.5),
            matSteel
        );
        stripMesh.position.set(bayX, bankCenterY, jackFaceZ - 0.001 * S);
        animGroup.add(stripMesh);
        mountSurfaceDecal(`patch_scribble_decal_u${u + 1}`, stripMesh, decalScribble, [bayW - 0.032 * S, stripH * 0.86], {
            face: '+z', surfaceOffset: 0.0025 * S
        });

        for (let r = 0; r < 2; r++) {
            const jy = bankCenterY + (r === 0 ? 0.0175 * S : -0.0175 * S);
            for (let c = 0; c < cols; c++) {
                const jx = bayX - spanX * 0.5 + (cols > 1 ? (c / (cols - 1)) * spanX : 0);
                const nut = makeMesh(`patch_jack_u${u + 1}_r${r}_c${c}`, jackNutGeo, c % 4 === 0 ? matBrass : matSteel);
                nut.rotation.x = Math.PI * 0.5;
                nut.position.set(jx, jy, jackFaceZ - 0.003 * S);
                const bore = makeMesh(`patch_bore_u${u + 1}_r${r}_c${c}`, jackBoreGeo, matRubber, false);
                bore.rotation.x = Math.PI * 0.5;
                bore.position.set(jx, jy, jackFaceZ + 0.0045 * S);
                animGroup.add(nut, bore);
                jackCoords.push({ u, r, c, x: jx, y: jy, z: jackFaceZ + 0.006 * S });
            }
        }
    }
    jackNutGeo.dispose();
    jackBoreGeo.dispose();

    // 6. Right-Hand Master Control / Signal LED Strip & Rotary Monitor Knob
    const ctrlX = bayX + bayW * 0.5 + 0.034 * S;
    const ctrlY = L.upperBottomY + L.upperH * 0.5;
    const ctrlPanel = markNamedPart(makeMesh(
        'patch_master_ctrl_bay',
        makeRecessedPanel(0.052 * S, Math.min(L.upperH - 0.016 * S, 0.14 * S), 0.012 * S, 0.006 * S, 0.006 * S, 0.002 * S, { upAxis: '+z' }),
        matChassis
    ));
    ctrlPanel.position.set(ctrlX, ctrlY, L.faceZ + L.faceThick * 0.5 - 0.001 * S);
    animGroup.add(ctrlPanel);

    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob, 0], [L.rKnob * 0.96, 0.014 * S], [L.rKnob * 0.80, 0.019 * S], [0, 0.019 * S]
    ], 12);
    const monitorKnob = markNamedPart(makeMesh('patch_monitor_knob', knobGeo, matRubber));
    monitorKnob.rotation.x = Math.PI * 0.5;
    monitorKnob.position.set(ctrlX, ctrlY - 0.014 * S, jackFaceZ - 0.002 * S);
    const knobCap = makeMesh('patch_knob_cap', makeRoundedBox(0.004 * S, 0.010 * S, 0.004 * S, 0.001 * S, 1, 2.5), matBrass, false);
    knobCap.position.set(ctrlX, ctrlY - 0.008 * S, jackFaceZ + 0.017 * S);
    animGroup.add(monitorKnob, knobCap);
    knobGeo.dispose();

    // Status LEDs + Protective Glass Lens
    const ledGeo = new THREE.SphereGeometry(0.0036 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const lx = ctrlX - 0.0135 * S + i * 0.009 * S;
        const led = makeMesh(`patch_signal_led_${i}`, ledGeo, i === 3 ? matLedPeak : matLed, false);
        led.position.set(lx, ctrlY + 0.016 * S, jackFaceZ + 0.001 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    const meterLens = makeMesh(
        'patch_meter_glass_lens',
        makeRoundedBox(0.040 * S, 0.014 * S, 0.004 * S, 0.002 * S, 1, 2.5),
        matGlass,
        false
    );
    meterLens.position.set(ctrlX, ctrlY + 0.016 * S, jackFaceZ + 0.0045 * S);
    animGroup.add(meterLens);

    // 7. Structure Knob: Sculpted 3D Braided Patch Cables + Knurled TRS Plugs
    if (patchCableCount > 0 && jackCoords.length >= 4) {
        const plugGeo = makeLatheProfile([
            [0, 0], [L.rPlug * 0.78, 0], [L.rPlug, 0.006 * S], [L.rPlug, 0.028 * S],
            [L.rPlug * 0.68, 0.036 * S], [L.rPlug * 0.56, 0.044 * S], [0, 0.044 * S]
        ], 8);
        const collarGeo = makeLatheProfile([
            [0, 0], [L.rPlug * 1.04, 0], [L.rPlug * 1.04, 0.005 * S], [0, 0.005 * S]
        ], 8);

        const maxPairs = Math.min(patchCableCount, 6);
        const pairSpecs = [
            [0, 3], [1, 5], [2, 6], [4, 7], [8, 12], [10, 15]
        ];
        for (let p = 0; p < maxPairs; p++) {
            const spec = pairSpecs[p % pairSpecs.length];
            const idxA = spec[0] % jackCoords.length;
            const idxB = (spec[1] + (rackUnits > 1 ? (p % rackUnits) * 16 : 8)) % jackCoords.length;
            const jA = jackCoords[idxA];
            const jB = jackCoords[idxB === idxA ? (idxA + 2) % jackCoords.length : idxB];
            const cMat = p % 2 === 0 ? matCableA : matCableB;

            for (const [endTag, jp] of [['a', jA], ['b', jB]]) {
                const plug = makeMesh(`patch_plug_${p}_${endTag}`, plugGeo, matSteel);
                plug.rotation.x = Math.PI * 0.5;
                plug.position.set(jp.x, jp.y, jp.z - 0.004 * S);
                const collar = makeMesh(`patch_plug_collar_${p}_${endTag}`, collarGeo, matBrass);
                collar.rotation.x = Math.PI * 0.5;
                collar.position.set(jp.x, jp.y, jp.z + 0.006 * S);
                animGroup.add(plug, collar);
            }

            const startZ = jA.z + 0.038 * S;
            const endZ = jB.z + 0.038 * S;
            const midX = (jA.x + jB.x) * 0.5;
            const sagDrop = (0.038 + (p % 3) * 0.016) * S;
            const midY = Math.max(0.024 * S, Math.min(jA.y, jB.y) - sagDrop);
            const bowZ = Math.max(startZ, endZ) + (0.034 + (p % 3) * 0.012) * S;
            const cableGeo = makeTaperedTube([
                [jA.x, jA.y, startZ - 0.006 * S],
                [jA.x * 0.72 + midX * 0.28, (jA.y + midY) * 0.5, bowZ * 0.96],
                [midX, midY, bowZ],
                [jB.x * 0.72 + midX * 0.28, (jB.y + midY) * 0.5, bowZ * 0.96],
                [jB.x, jB.y, endZ - 0.006 * S]
            ], L.rCable, 14, 6, { profile: 'round' });
            const cableMesh = markNamedPart(makeMesh(`patch_cable_${p}`, cableGeo, cMat));
            animGroup.add(cableMesh);
        }
        plugGeo.dispose();
        collarGeo.dispose();
    }

    // 8. Top-Hinged Service / Normaling Access Hatch (lid_pivot at upper-rear rim, opens -X)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.chassisTopY, L.hatchHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.44), 0, 0] });

    const lidPanel = markNamedPart(makeMesh(
        'patch_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchThick, L.hatchD, 0.005 * S, 2, sm)),
        matChassis
    ));
    lidPanel.position.set(0, L.hatchThick * 0.5, L.hatchD * 0.5);
    lidOff.add(lidPanel);

    const lidVentRecess = makeMesh(
        'patch_hatch_vent_bay',
        makeRecessedPanel(L.hatchW * 0.72, 0.008 * S, L.hatchD * 0.58, 0.016 * S, 0.005 * S, 0.002 * S, { upAxis: '+y' }),
        matFace
    );
    lidVentRecess.position.set(0, L.hatchThick + 0.001 * S, L.hatchD * 0.5);
    lidOff.add(lidVentRecess);

    for (let s = 0; s < 5; s++) {
        const slatZ = L.hatchD * 0.28 + s * (L.hatchD * 0.11);
        const slat = makeMesh(`patch_hatch_slat_${s}`, makeRoundedBox(L.hatchW * 0.58, 0.004 * S, 0.010 * S, 0.0015 * S, 1, 2.5), matRubber);
        slat.position.set(0, L.hatchThick + 0.003 * S, slatZ);
        lidOff.add(slat);
    }

    const lidLatch = makeMesh('patch_hatch_thumb_latch', makeRoundedBox(0.054 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5), matBrass);
    lidLatch.position.set(0, L.hatchThick * 0.65, L.hatchD + 0.004 * S);
    lidOff.add(lidLatch);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `patch_hatch_hinge_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.hatchW * 0.34 - 0.018 * S), L.chassisTopY + 0.004 * S, L.hatchHingeZ],
            [sgn * (L.hatchW * 0.34 + 0.018 * S), L.chassisTopY + 0.004 * S, L.hatchHingeZ],
            0.0065 * S, matSteel, { parent: animGroup, embed: 0.004 * S }
        );
    }

    // 9. Front Pull-Out Patch-Cord / Adapter Storage Drawer (prismatic_slide along +Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.trayY, L.chassisFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh(
        'patch_cable_drawer_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matChassis
    ));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayFront = makeMesh(
        'patch_cable_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.016 * S, L.trayH + 0.008 * S, 0.014 * S, 0.005 * S, 2, sm)),
        matFace
    );
    trayFront.position.set(0, 0, 0.006 * S);
    const trayPull = makeMesh(
        'patch_cable_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5)),
        matBrass
    );
    trayPull.position.set(0, 0, 0.018 * S);
    drawerOff.add(trayBox, trayFront, trayPull);

    // Spare TRS adapters stowed inside the sliding tray
    const spareGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.036 * S], [0.004 * S, 0.052 * S], [0, 0.052 * S]], 8);
    for (const sx of [-0.07 * S, 0.06 * S]) {
        const spare = makeMesh(`patch_spare_adapter_${sx > 0 ? 'l' : 'r'}`, spareGeo, matBrass);
        spare.rotation.z = Math.PI * 0.5;
        spare.position.set(sx, -0.002 * S, -L.trayD * 0.42);
        drawerOff.add(spare);
    }
    spareGeo.dispose();

    // 10. Detailed Rear Panel (-Z): Recessed I/O Bay, DB25s, Balanced XLRs, IEC Power, Ground Post, Lacing Bar & Spec Decal
    const rearPanelY = L.upperBottomY + L.upperH * 0.5;
    const rearRecess = markNamedPart(makeMesh(
        'patch_rear_io_bay',
        makeRecessedPanel(L.chassisW - 0.05 * S, L.upperH - 0.016 * S, 0.014 * S, 0.012 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' }),
        matFace
    ));
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, rearPanelY, L.chassisBackZ - 0.002 * S);
    animGroup.add(rearRecess);

    // Rear Spec Plaque Decal on lower rear apron (-Z)
    const rearPlaque = makeMesh(
        'patch_rear_spec_plaque',
        makeRoundedBox(0.24 * S, 0.028 * S, 0.006 * S, 0.002 * S, 1, 2.5),
        matSteel
    );
    rearPlaque.position.set(0, L.trayY, L.chassisBackZ - 0.002 * S);
    animGroup.add(rearPlaque);
    mountSurfaceDecal('patch_rear_spec_decal', rearPlaque, decalRearSpec, [0.228 * S, 0.024 * S], {
        face: '-z', surfaceOffset: 0.0025 * S
    });

    // Twin DB25 Multi-Pin Connectors
    for (const dx of [-0.125 * S, -0.035 * S]) {
        const dbHousing = makeMesh(`patch_rear_db25_${dx < -0.08 * S ? 'a' : 'b'}`, makeRoundedBox(0.064 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.5), matSteel);
        dbHousing.position.set(dx, rearPanelY, L.chassisBackZ - 0.008 * S);
        const dbCore = makeMesh(`patch_rear_db25_core_${dx < -0.08 * S ? 'a' : 'b'}`, makeRoundedBox(0.046 * S, 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.5), matRubber);
        dbCore.position.set(dx, rearPanelY, L.chassisBackZ - 0.014 * S);
        animGroup.add(dbHousing, dbCore);
    }

    // 4 Rear Balanced XLR/TRS Output Ports
    const xlrGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0.008 * S, 0.014 * S], [0, 0.014 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const xlr = makeMesh(`patch_rear_xlr_${i}`, xlrGeo, matSteel);
        xlr.rotation.x = -Math.PI * 0.5;
        xlr.position.set(0.035 * S + i * 0.028 * S, rearPanelY, L.chassisBackZ - 0.004 * S);
        animGroup.add(xlr);
    }
    xlrGeo.dispose();

    // IEC Power Inlet & Brass Grounding Thumbscrew
    const iecInlet = markNamedPart(makeMesh('patch_rear_iec_inlet', makeRecessedPanel(0.036 * S, 0.026 * S, 0.012 * S, 0.005 * S, 0.007 * S, 0.002 * S, { upAxis: '+z' }), matRubber));
    iecInlet.rotation.y = Math.PI;
    iecInlet.position.set(0.165 * S, rearPanelY, L.chassisBackZ - 0.005 * S);
    const gndPost = makeMesh('patch_rear_ground_post', makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.0065 * S, 0.016 * S], [0, 0.016 * S]], 8), matBrass);
    gndPost.rotation.x = -Math.PI * 0.5;
    gndPost.position.set(-0.185 * S, rearPanelY, L.chassisBackZ - 0.003 * S);
    animGroup.add(iecInlet, gndPost);

    // Rear Cable Strain-Relief Lacing Bar
    const laceY = L.upperBottomY + 0.018 * S;
    const laceGeo = makeTaperedTube([
        [-0.18 * S, laceY, L.chassisBackZ + 0.006 * S],
        [-0.18 * S, laceY, L.chassisBackZ - 0.044 * S],
        [0.18 * S, laceY, L.chassisBackZ - 0.044 * S],
        [0.18 * S, laceY, L.chassisBackZ + 0.006 * S]
    ], 0.005 * S, 12, 8, { profile: 'round' });
    const laceBar = markNamedPart(makeMesh('patch_rear_lacing_bar', laceGeo, matSteel));
    animGroup.add(laceBar);

    // 11. Sockets & Colliders
    addSocket('top_stack', lidOff, [0, L.hatchThick, L.hatchD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.004 * S, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-0.14 * S, L.upperBottomY + L.upperH * 0.5, jackFaceZ + 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('slot_2', animGroup, [0.14 * S, L.upperBottomY + L.upperH * 0.5, jackFaceZ + 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_patchbay_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_patchbay_drawer', type: 'box', parentNode: drawerOff, layer: 'mechanism' });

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