// Asset: studio_headphone_stand | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted G2 studio headphone stand with weighted valet plinth, optional DAC/USB-C hub, rear cable hook & contoured cradle.
// Rig: handheld_showcase (zeroed cradle_pivot + core_pivot + volume_knob_pivot) | Alignment: auto-bottom.

export const meta = {
    id: 'studio_headphone_stand',
    name: 'Studio Headphone Stand',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'headphone_cradle', 'usb_dac_hub', 'ambient_base_glow'],
    sceneTags: ['headphone', 'stand', 'audio', 'studio', 'desktop', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'anodized_silver', options: ['anodized_silver', 'walnut_brass', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 },
        hasUsbHub: { type: 'boolean', group: 'structure', default: true },
        hasCableHook: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Studio Pro', values: { colorway: 'anodized_silver', accentColor: '', standHeight: 1.05, hasUsbHub: true, hasCableHook: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Desktop Stand', values: { colorway: 'anodized_silver', accentColor: '', standHeight: 0.85, hasUsbHub: false, hasCableHook: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Walnut Audiophile Tall', values: { colorway: 'walnut_brass', accentColor: '', standHeight: 1.25, hasUsbHub: true, hasCableHook: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Obsidian Night Glow', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', standHeight: 1.10, hasUsbHub: true, hasCableHook: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Artisan Walnut Hook', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', standHeight: 0.95, hasUsbHub: false, hasCableHook: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['studio_monitor_riser', 'mechanical_macro_pad', 'desktop_dac_amp', 'articulated_mic_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['anodized_silver', 'walnut_brass', 'obsidian_pro'], 'anodized_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.85, 1.25, 1.05);
    const hasUsbHub = options.hasUsbHub !== undefined ? Boolean(options.hasUsbHub) : true;
    const hasCableHook = options.hasCableHook !== undefined ? Boolean(options.hasCableHook) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, hasUsbHub, hasCableHook, nightMode, scale: S });

    const PALETTES = {
        anodized_silver: {
            body: '#D4DCE4', hardware: '#B8C4D0', pad: '#3A414A', rubber: '#252A32', glow: '#00E5FF',
            bodyRough: 0.28, bodyMetal: 0.52, bodyHdrMetal: 0.88
        },
        walnut_brass: {
            body: '#8E5E36', hardware: '#D4A24C', pad: '#4E3422', rubber: '#28221E', glow: '#FF9E2C',
            bodyRough: 0.68, bodyMetal: 0.04, bodyHdrMetal: 0.08
        },
        obsidian_pro: {
            body: '#363C46', hardware: '#8A96A4', pad: '#262B33', rubber: '#1C2026', glow: '#FF3B6B',
            bodyRough: 0.34, bodyMetal: 0.48, bodyHdrMetal: 0.84
        }
    };
    const pal = PALETTES[colorway] || PALETTES.anodized_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        footH: 0.022 * S,
        baseW: 0.56 * S,
        baseD: 0.50 * S,
        baseLowerH: 0.078 * S,
        glowRingH: 0.018 * S,
        baseUpperH: 0.036 * S,
        baseTopY: (0.022 + 0.078 + 0.018 + 0.036) * S,
        colBaseZ: -0.105 * S,
        cradleY: (standHeight - 0.095) * S,
        cradleZ: 0.015 * S,
        cradleHalfW: 0.165 * S,
        cradleDrop: 0.052 * S,
        archRise: 0.046 * S,
        cradleTopY: (standHeight - 0.095 + 0.046 + 0.038) * S,
        rFlange: 0.082 * S,
        rYoke: 0.044 * S,
        rBolt: 0.013 * S,
        rKnob: 0.024 * S
    });

    const matBody = makeMat('mat_stand_body', 'primary_surface', {
        color: pal.body, roughness: pal.bodyRough, metalness: pal.bodyMetal, hdrMetalness: pal.bodyHdrMetal,
        microKind: colorway === 'walnut_brass' ? 'wood' : 'metal', hdrClearcoat: 0.35
    });
    const matHardware = makeMat('mat_stand_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPad = makeMat('mat_stand_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.anodized_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_body) {
            matByName.mat_stand_body.color.set(p.body);
            setBasePbr(matByName.mat_stand_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdrMetal });
        }
        if (matByName.mat_stand_hardware) matByName.mat_stand_hardware.color.set(p.hardware);
        if (matByName.mat_stand_pad) matByName.mat_stand_pad.color.set(p.pad);
        if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.22);
            setNightEmissive(matByName.mat_stand_glow, g, 1.45);
        }
        if (matByName.mat_dac_decal) {
            setDayEmissive(matByName.mat_dac_decal, g, 0.28);
            setNightEmissive(matByName.mat_dac_decal, g, 1.25);
        }
    });

    // ---- 1. Weighted Multi-Tier Base Plinth ----
    const baseGroup = [];
    const rubberRing = makeMesh(
        'stand_base_rubber_ring',
        makeRoundedBox(L.baseW * 0.90, L.footH, L.baseD * 0.90, 0.012 * S, 2, roleProfile.smoothness),
        matRubber
    );
    rubberRing.position.set(0, L.footH * 0.5, 0);
    animGroup.add(rubberRing);
    baseGroup.push(rubberRing);

    const footGeo = makeRoundedBox(0.088 * S, L.footH * 1.05, 0.088 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`stand_base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.37), L.footH * 0.52, sz * (L.baseD * 0.35));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const baseLower = markNamedPart(makeMesh(
        'stand_base_lower',
        makeRoundedBox(L.baseW, L.baseLowerH, L.baseD, 0.032 * S, 3, 2.6, 0.96),
        matBody
    ));
    baseLower.position.set(0, L.footH + L.baseLowerH * 0.5 - 0.004 * S, 0);
    animGroup.add(baseLower);
    baseGroup.push(baseLower);

    const glowRing = markNamedPart(makeMesh(
        'stand_base_glow_ring',
        makeRoundedBox(L.baseW * 0.92, L.glowRingH + 0.008 * S, L.baseD * 0.92, 0.010 * S, 2, 2.5),
        matGlow,
        false
    ));
    glowRing.position.set(0, L.footH + L.baseLowerH + L.glowRingH * 0.5 - 0.006 * S, 0);
    animGroup.add(glowRing);

    const baseUpper = markNamedPart(makeMesh(
        'stand_base_upper_deck',
        makeRoundedBox(L.baseW * 0.94, L.baseUpperH, L.baseD * 0.94, 0.022 * S, 3, 2.6, 0.97),
        matBody
    ));
    baseUpper.position.set(0, L.baseTopY - L.baseUpperH * 0.5 - 0.006 * S, 0);
    animGroup.add(baseUpper);
    baseGroup.push(baseUpper);

    const valetW = L.baseW * 0.72;
    const valetD = L.baseD * 0.38;
    const valetZ = L.baseD * 0.16;
    const valetTray = markNamedPart(makeMesh(
        'stand_valet_tray_recess',
        makeRecessedPanel(valetW, 0.026 * S, valetD, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }),
        matHardware
    ));
    valetTray.position.set(0, L.baseTopY - 0.006 * S, valetZ);
    animGroup.add(valetTray);

    const valetPad = makeMesh(
        'stand_valet_leather_pad',
        makeRoundedBox(valetW - 0.044 * S, 0.010 * S, valetD - 0.044 * S, 0.004 * S, 2, 2.4),
        matPad
    );
    valetPad.position.set(0, L.baseTopY - 0.007 * S, valetZ);
    animGroup.add(valetPad);

    const matQiDecal = makeCanvasDecal('mat_valet_qi_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.72)';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 5;
        ctx2d.setLineDash([14, 10]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.27, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx2d.beginPath();
        ctx2d.moveTo(cx + 8, cy - 34);
        ctx2d.lineTo(cx - 22, cy + 4);
        ctx2d.lineTo(cx - 2, cy + 4);
        ctx2d.lineTo(cx - 10, cy + 36);
        ctx2d.lineTo(cx + 22, cy - 4);
        ctx2d.lineTo(cx + 2, cy - 4);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.15 });
    mountSurfaceDecal('stand_valet_qi_decal', valetPad, matQiDecal, [0.11 * S, 0.11 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Optional Front DAC & USB-C Hub Console ----
    if (hasUsbHub) {
        const hubW = L.baseW * 0.62;
        const hubH = 0.068 * S;
        const hubD = 0.056 * S;
        const hubHousing = markNamedPart(makeMesh(
            'stand_dac_hub_housing',
            makeRoundedBox(hubW, hubH, hubD, 0.012 * S, 2, 2.6),
            matHardware
        ));
        mountOnBounds(hubHousing, baseLower, '+z', 0.010 * S, [0, 0.004 * S, 0], animGroup);
        baseGroup.push(hubHousing);

        const matDacDecal = makeCanvasDecal('mat_dac_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D121A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#E8F0F8';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HI-RES DAC', 28, h * 0.34, w * 0.56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('32-BIT / 384kHz', 28, h * 0.70, w * 0.56);
            for (let i = 0; i < 6; i++) {
                const barH = (0.28 + ((i * 37) % 55) / 100) * (h * 0.62);
                ctx2d.fillStyle = i >= 4 ? '#FF9E2C' : glowHex;
                ctx2d.fillRect(w - 148 + i * 21, h * 0.82 - barH, 13, barH);
            }
        }, {
            width: 512, height: 160, transparent: false, roughness: 0.14, metalness: 0.08,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('stand_dac_oled_screen', hubHousing, matDacDecal, [hubW * 0.56, hubH * 0.64], {
            face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [-hubW * 0.14, 0], parent: animGroup
        });

        const portBay = makeMesh(
            'stand_usb_port_bay',
            makeRecessedPanel(hubW * 0.26, hubH * 0.52, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S),
            matRubber
        );
        portBay.position.set(
            hubHousing.position.x + hubW * 0.29,
            hubHousing.position.y,
            hubHousing.position.z + hubD * 0.5 - 0.005 * S
        );
        animGroup.add(portBay);

        const usbGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        for (const [idx, dx] of [-0.019 * S, 0.019 * S].entries()) {
            const port = makeMesh(`stand_usbc_port_${idx + 1}`, usbGeo, matHardware);
            port.position.set(portBay.position.x + dx, portBay.position.y + 0.007 * S, portBay.position.z + 0.003 * S);
            animGroup.add(port);
        }
        usbGeo.dispose();

        const jackCollar = makeMesh(
            'stand_audio_jack_ring',
            makeLatheProfile([
                [0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0.007 * S, 0.014 * S], [0, 0.014 * S]
            ], 12),
            matHardware
        );
        jackCollar.rotation.x = Math.PI * 0.5;
        jackCollar.position.set(portBay.position.x, portBay.position.y - 0.010 * S, portBay.position.z + 0.001 * S);
        animGroup.add(jackCollar);

        const knobPivot = markNamedPart(mountPivotAtLocal('volume_knob_pivot', animGroup, [
            hubHousing.position.x + hubW * 0.5 + 0.006 * S,
            hubHousing.position.y,
            hubHousing.position.z
        ], {
            role: 'volume_dial', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-150, 150] }
        }));
        const knobMesh = makeMesh(
            'stand_volume_knob',
            makeLatheProfile([
                [0, 0], [L.rKnob * 0.85, 0], [L.rKnob, 0.006 * S], [L.rKnob, 0.026 * S],
                [L.rKnob * 0.86, 0.032 * S], [0, 0.032 * S]
            ], 14),
            matHardware
        );
        knobMesh.rotation.z = -Math.PI * 0.5;
        knobPivot.add(knobMesh);
    }

    // ---- 3. Sculpted Cantilevered Spine Column & Flange ----
    const colGroup = [];
    const flangeMesh = markNamedPart(makeMesh(
        'stand_col_flange',
        makeLatheProfile([
            [0, 0], [L.rFlange, 0], [L.rFlange, 0.022 * S],
            [L.rFlange * 0.78, 0.036 * S], [L.rFlange * 0.64, 0.052 * S], [0, 0.052 * S]
        ], 18),
        matHardware
    ));
    flangeMesh.position.set(0, L.baseTopY - 0.014 * S, L.colBaseZ);
    animGroup.add(flangeMesh);
    colGroup.push(flangeMesh);

    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.014 * S], [L.rBolt * 0.7, 0.018 * S], [0, 0.018 * S]
    ], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bolt = makeMesh(`stand_flange_bolt_${i + 1}`, boltGeo, matBody);
        bolt.position.set(
            Math.cos(ang) * (L.rFlange * 0.76),
            L.baseTopY + 0.006 * S,
            L.colBaseZ + Math.sin(ang) * (L.rFlange * 0.76)
        );
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const colStartY = L.baseTopY + 0.012 * S;
    const colSpanY = L.cradleY - colStartY;
    const spinePts = [
        [0, colStartY, L.colBaseZ],
        [0, colStartY + colSpanY * 0.28, L.colBaseZ - 0.036 * S],
        [0, colStartY + colSpanY * 0.62, L.colBaseZ - 0.024 * S],
        [0, colStartY + colSpanY * 0.86, L.cradleZ - 0.042 * S],
        [0, L.cradleY + 0.010 * S, L.cradleZ]
    ];
    const spineMesh = markNamedPart(makeMesh(
        'stand_spine_column',
        makeTaperedTube(spinePts, [0.044 * S, 0.040 * S, 0.036 * S, 0.033 * S, 0.030 * S], 20, 12, {
            profile: 'rect', aspect: 0.64, squareness: 0.65, widthHint: [1, 0, 0], capEnds: true
        }),
        matBody
    ));
    animGroup.add(spineMesh);
    colGroup.push(spineMesh);

    const railPts = spinePts.map(([x, y, z], idx) => [
        x,
        idx === 0 ? y + 0.022 * S : idx === spinePts.length - 1 ? y - 0.018 * S : y,
        z + 0.024 * S
    ]);
    const spineRail = makeMesh(
        'stand_spine_accent_rail',
        makeTaperedTube(railPts, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S], 18, 8, {
            profile: 'd_trim', aspect: 0.72, widthHint: [1, 0, 0], capEnds: true
        }),
        matHardware
    );
    animGroup.add(spineRail);

    // ---- 4. Rear Spine Detail & Optional Cable Hook (Back-3/4 Polish) ----
    const rearBadgeY = colStartY + colSpanY * 0.44;
    const rearBadgeZ = L.colBaseZ - 0.056 * S;
    const rearBadge = markNamedPart(makeMesh(
        'stand_rear_badge_plate',
        makeRoundedBox(0.092 * S, 0.16 * S, 0.032 * S, 0.010 * S, 2, 2.5),
        matHardware
    ));
    rearBadge.position.set(0, rearBadgeY, rearBadgeZ);
    animGroup.add(rearBadge);

    const rearVent = makeMesh(
        'stand_rear_vent_recess',
        makeRecessedPanel(0.062 * S, 0.11 * S, 0.016 * S, 0.010 * S, 0.008 * S, 0.003 * S),
        matRubber
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, rearBadgeY, rearBadgeZ - 0.012 * S);
    animGroup.add(rearVent);

    if (hasCableHook) {
        const hookY = colStartY + colSpanY * 0.68;
        const hookZ = L.colBaseZ - 0.044 * S;
        const hookMount = markNamedPart(makeMesh(
            'stand_cable_hook_mount',
            makeRoundedBox(0.074 * S, 0.052 * S, 0.042 * S, 0.010 * S, 2, 2.5),
            matHardware
        ));
        hookMount.position.set(0, hookY, hookZ);
        animGroup.add(hookMount);

        const hookPts = [
            [0, hookY, hookZ - 0.010 * S],
            [0, hookY - 0.006 * S, hookZ - 0.072 * S],
            [0, hookY + 0.018 * S, hookZ - 0.104 * S],
            [0, hookY + 0.062 * S, hookZ - 0.098 * S]
        ];
        const cableHook = markNamedPart(makeMesh(
            'stand_cable_hook_arm',
            makeTaperedTube(hookPts, [0.016 * S, 0.015 * S, 0.014 * S, 0.011 * S], 14, 10, {
                profile: 'strap', aspect: 0.55, widthHint: [1, 0, 0], capEnds: true
            }),
            matHardware
        ));
        animGroup.add(cableHook);

        const hookTipCap = makeMesh(
            'stand_cable_hook_tip',
            makeRoundedBox(0.044 * S, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.5),
            matPad
        );
        hookTipCap.position.set(0, hookY + 0.064 * S, hookZ - 0.098 * S);
        animGroup.add(hookTipCap);

        const cableClip = makeMesh(
            'stand_cable_clip_ring',
            new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 16),
            matRubber
        );
        cableClip.rotation.y = Math.PI * 0.5;
        cableClip.position.set(0, colStartY + colSpanY * 0.22, L.colBaseZ - 0.058 * S);
        animGroup.add(cableClip);
    }

    // ---- 5. Articulated Cradle Yoke & Contoured Headband Saddle ----
    const cradlePivot = markNamedPart(mountPivotAtLocal('cradle_pivot', animGroup, [0, L.cradleY, L.cradleZ], {
        role: 'cradle_swivel', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));

    const yokeCollar = makeMesh(
        'stand_yoke_collar',
        makeLatheProfile([
            [0, -0.022 * S], [L.rYoke * 0.82, -0.022 * S], [L.rYoke, -0.008 * S],
            [L.rYoke, 0.022 * S], [L.rYoke * 0.85, 0.032 * S], [0, 0.032 * S]
        ], 16),
        matHardware
    );
    cradlePivot.add(yokeCollar);

    const yokeHub = markNamedPart(makeMesh(
        'stand_yoke_hub',
        makeRoundedBox(0.115 * S, 0.058 * S, 0.118 * S, 0.018 * S, 2, 2.6),
        matBody
    ));
    yokeHub.position.set(0, 0.028 * S, 0);
    cradlePivot.add(yokeHub);
    colGroup.push(yokeHub);

    const sideBoltGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.012 * S], [L.rBolt * 0.78, 0.016 * S], [0, 0.016 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        const yBolt = makeMesh(`stand_yoke_bolt_${sx > 0 ? 'l' : 'r'}`, sideBoltGeo, matHardware);
        yBolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        yBolt.position.set(sx * 0.054 * S, 0.028 * S, 0);
        cradlePivot.add(yBolt);
    }
    sideBoltGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cradlePivot, [0, 0.028 * S, 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreJewel = makeMesh(
        'stand_core_jewel',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0))),
        matGlow,
        false
    );
    coreJewel.scale.set(1.0, 1.0, 0.55);
    corePivot.add(coreJewel);

    const archPts = [];
    const padPts = [];
    const archSteps = 9;
    for (let i = 0; i <= archSteps; i++) {
        const u = (i / archSteps) * 2 - 1;
        const x = u * L.cradleHalfW;
        const yArch = L.archRise + 0.012 * S - (u * u) * L.cradleDrop;
        archPts.push([x, yArch, 0]);
        if (i >= 1 && i <= archSteps - 1) {
            padPts.push([x * 0.94, yArch + 0.012 * S, 0]);
        }
    }

    const cradleMetal = markNamedPart(makeMesh(
        'stand_cradle_arch_metal',
        makeTaperedTube(archPts, 0.072 * S, 18, 10, {
            profile: 'strap', aspect: 0.24, widthHint: [0, 0, 1], capEnds: true
        }),
        matHardware
    ));
    cradlePivot.add(cradleMetal);
    colGroup.push(cradleMetal);

    const cradlePad = markNamedPart(makeMesh(
        'stand_cradle_cushion_pad',
        makeTaperedTube(padPts, 0.064 * S, 16, 10, {
            profile: 'strap', aspect: 0.22, widthHint: [0, 0, 1], capEnds: true
        }),
        matPad
    ));
    cradlePivot.add(cradlePad);

    const lipGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.018 * S, 0.007 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const lip = makeMesh(`stand_cradle_lip_${sz > 0 ? 'f' : 'b'}`, lipGeo, matBody);
        lip.position.set(0, L.archRise + 0.028 * S, sz * 0.068 * S);
        cradlePivot.add(lip);
    }
    lipGeo.dispose();

    const endCapGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.148 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const endCap = makeMesh(`stand_cradle_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBody);
        endCap.position.set(sx * (L.cradleHalfW + 0.004 * S), L.archRise + 0.012 * S - L.cradleDrop, 0);
        endCap.rotation.z = -sx * 0.42;
        cradlePivot.add(endCap);
    }
    endCapGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('label_anchor', animGroup, [0, L.cradleTopY + 0.14 * S, L.cradleZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('top_stack', cradlePivot, [0, L.archRise + 0.034 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(baseGroup, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(colGroup, { name: 'col_stand_column', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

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