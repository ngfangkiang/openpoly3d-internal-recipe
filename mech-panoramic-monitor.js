// Asset: mech_panoramic_monitor | Pack: cockpit_driver_pack | OpenPoly3D V1.0 Recipe
// Archetype: fps_cockpit | Rig: fps_rig | Pivot: camera-origin (-Z view, z <= -0.22m)
export const meta = {
    id: 'mech_panoramic_monitor',
    name: 'Mech Panoramic Monitor',
    pack: 'cockpit_driver_pack',
    archetype: 'fps_cockpit',
    rigClass: 'fps_rig',
    pivot: 'camera-origin',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '-Z', upAxis: '+Y' },
    affordances: ['first_person_cockpit', 'panoramic_monitor', 'throttle_lever', 'holographic_hud'],
    sceneTags: ['mech', 'cockpit', 'panoramic', 'monitor', 'hud', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 155, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_titanium', options: ['aegis_titanium', 'hazard_industrial', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panoramicSpan: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.04 },
        screenCount: { type: 'select', group: 'structure', default: '3', options: ['1', '3', '5'] },
        hasHudCombiner: { type: 'boolean', group: 'structure', default: true },
        throttleTilt: { type: 'number', group: 'state', default: 0.18, min: -0.35, max: 0.45, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Aegis Tri-Screen Rig', values: { colorway: 'aegis_titanium', accentColor: '', panoramicSpan: 1.06, screenCount: '3', hasHudCombiner: true, throttleTilt: 0.18, nightMode: false } },
        compact_min: { label: 'Compact Single MFD', values: { colorway: 'stealth_obsidian', accentColor: '', panoramicSpan: 0.90, screenCount: '1', hasHudCombiner: false, throttleTilt: 0.0, nightMode: false } },
        grand_max: { label: '5-Screen Heavy Command', values: { colorway: 'hazard_industrial', accentColor: '', panoramicSpan: 1.22, screenCount: '5', hasHudCombiner: true, throttleTilt: 0.35, nightMode: false } },
        night_or_state: { label: 'Night Ops Backlit HUD', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', panoramicSpan: 1.10, screenCount: '3', hasHudCombiner: true, throttleTilt: 0.25, nightMode: true } },
        alt_silhouette: { label: '5-Screen No Combiner', values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', panoramicSpan: 0.98, screenCount: '5', hasHudCombiner: false, throttleTilt: -0.20, nightMode: false } }
    },
    relatedAssets: ['golden_tactical_fps_rig', 'mech_pilot_seat', 'scifi_holo_radar_console', 'mecha_shoulder_missile_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_titanium', 'hazard_industrial', 'stealth_obsidian'], 'aegis_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panoramicSpan = clamp(options.panoramicSpan, 0.90, 1.22, 1.06);
    const screenCount = pick(String(options.screenCount ?? '3'), ['1', '3', '5'], '3');
    const hasHudCombiner = options.hasHudCombiner !== undefined ? Boolean(options.hasHudCombiner) : true;
    const throttleTilt = clamp(options.throttleTilt, -0.35, 0.45, 0.18);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, panoramicSpan, screenCount, hasHudCombiner, throttleTilt, nightMode });

    const screenNum = Number(screenCount);
    const PALETTES = {
        aegis_titanium: { chassis: '#5A6676', trim: '#252B34', metal: '#B8C4D0', hazard: '#E6A832', glow: '#00E5FF' },
        hazard_industrial: { chassis: '#D49A2A', trim: '#2A2F38', metal: '#98A4B2', hazard: '#D94336', glow: '#FF9E2C' },
        stealth_obsidian: { chassis: '#2E3440', trim: '#191D24', metal: '#6E7A8A', hazard: '#C93B4B', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        dashW: panoramicSpan * 0.92,
        dashH: 0.13,
        dashD: 0.19,
        dashY: -0.335,
        dashZ: -0.725,
        dashTopY: -0.27,
        dashMaxZ: -0.63,
        centerW: panoramicSpan * 0.36,
        centerH: 0.23,
        mfdD: 0.056,
        mfdCenterY: -0.085,
        mfdCenterZ: -0.595,
        wingW: panoramicSpan * 0.235,
        wingH: 0.205,
        wingYaw: 0.42,
        auxW: panoramicSpan * 0.21,
        auxH: 0.098,
        auxPitch: 0.20,
        shelfW: 0.16,
        shelfH: 0.064,
        shelfD: 0.25,
        shelfY: -0.315,
        shelfZ: -0.49,
        shelfX: panoramicSpan * 0.36,
        ctrlY: -0.275,
        ctrlZ: -0.405,
        rBoot: 0.036,
        rDial: 0.015,
        rBolt: 0.0085,
        rCable: 0.014,
        screenNum,
        hasHudCombiner: hasHudCombiner ? 1 : 0
    });

    const matChassis = makeMat('mat_cockpit_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_cockpit_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cockpit_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matHazard = makeMat('mat_cockpit_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.52, metalness: 0.08
    });
    const matGlass = makeMat('mat_cockpit_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.20, depthWrite: false
    });
    const matGlow = makeMat('mat_cockpit_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCenterScreen = makeCanvasDecal('mat_mfd_center_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A121C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.globalAlpha = 0.28;
        for (let i = 1; i < 6; i++) {
            const gx = (w / 6) * i;
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
        }
        ctx2d.beginPath(); ctx2d.moveTo(16, h * 0.5); ctx2d.lineTo(w - 16, h * 0.5); ctx2d.stroke();
        ctx2d.globalAlpha = 1.0;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 58, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 - 82, h * 0.5); ctx2d.lineTo(w * 0.5 - 32, h * 0.5);
        ctx2d.moveTo(w * 0.5 + 32, h * 0.5); ctx2d.lineTo(w * 0.5 + 82, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.5 - 76); ctx2d.lineTo(w * 0.5, h * 0.5 - 32);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('PANORAMIC OPTICS // SYNC', 26, 42, w - 52);
        ctx2d.fillText('HDG 042  ALT 118M  CORE 98%', 26, h - 26, w - 52);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(32, 74, 24, 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 56, 74, 24, 118);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matWingScreenL = makeCanvasDecal('mat_mfd_wing_l_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#09111A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        const cx = w * 0.38;
        const cy = h * 0.54;
        for (const r of [34, 62, 88]) {
            ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FF3B6B';
        ctx2d.beginPath(); ctx2d.arc(cx + 38, cy - 28, 9, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.beginPath(); ctx2d.arc(cx - 46, cy + 16, 8, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('LIDAR SWEEP', 24, 38, w - 48);
        ctx2d.fillRect(w * 0.68, 66, 120, 22);
        ctx2d.fillRect(w * 0.68, 104, 92, 22);
        ctx2d.fillRect(w * 0.68, 142, 134, 22);
        ctx2d.fillText('TARGETS: 02', w * 0.68, 212, 146);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matWingScreenR = makeCanvasDecal('mat_mfd_wing_r_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#09111A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('ARMOR & WEAPONS', 24, 38, w - 48);
        ctx2d.strokeRect(42, 64, 118, 152);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(58, 82, 86, 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(58, 142, 36, 56);
        ctx2d.fillRect(108, 142, 36, 56);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(198, 76, 260, 26);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(198, 122, 212, 26);
        ctx2d.fillRect(198, 168, 184, 26);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const matAuxScreen = makeCanvasDecal('mat_mfd_aux_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.beginPath();
        for (let i = 0; i <= 16; i++) {
            const px = 28 + ((w - 56) * i) / 16;
            const py = h * 0.56 + Math.sin(i * 1.1) * 44;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('TELEMETRY LINK // ACTIVE', 24, 46, w - 48);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matHudReticle = makeCanvasDecal('mat_hud_combiner_reticle', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 68, -Math.PI * 0.35, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 68, Math.PI * 0.65, Math.PI * 1.35); ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 - 110, h * 0.5); ctx2d.lineTo(w * 0.5 - 42, h * 0.5);
        ctx2d.moveTo(w * 0.5 + 42, h * 0.5); ctx2d.lineTo(w * 0.5 + 110, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.5 - 32); ctx2d.lineTo(w * 0.5, h * 0.5 + 32);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('LOCK // 1.4KM', w * 0.5 - 82, 46, 170);
    }, {
        width: 512, height: 256, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cockpit_chassis) matByName.mat_cockpit_chassis.color.set(p.chassis);
        if (matByName.mat_cockpit_trim) matByName.mat_cockpit_trim.color.set(p.trim);
        if (matByName.mat_cockpit_metal) matByName.mat_cockpit_metal.color.set(p.metal);
        if (matByName.mat_cockpit_hazard) matByName.mat_cockpit_hazard.color.set(p.hazard);
        if (matByName.mat_cockpit_glow) {
            matByName.mat_cockpit_glow.color.set(g);
            setDayEmissive(matByName.mat_cockpit_glow, g, 0.40);
            setNightEmissive(matByName.mat_cockpit_glow, g, 1.45);
        }
        for (const mName of ['mat_mfd_center_screen', 'mat_mfd_wing_l_screen', 'mat_mfd_wing_r_screen', 'mat_mfd_aux_screen', 'mat_hud_combiner_reticle']) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, 0.42);
                setNightEmissive(matByName[mName], g, 1.35);
            }
        }
    });

    const dashGroup = markNamedPart(makeGroup('cockpit_console_group'));
    animGroup.add(dashGroup);

    const dashMain = markNamedPart(makeMesh('dash_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.dashW, L.dashH, L.dashD, 0.022, 2, 2.45)), matChassis));
    dashMain.position.set(0, L.dashY, L.dashZ);
    dashMain.userData.aoOccluder = false;
    dashGroup.add(dashMain);

    const dashSkirt = makeMesh('dash_sub_skirt', makeRoundedBox(L.dashW * 0.78, 0.11, L.dashD * 0.88, 0.018, 2, 2.5), matTrim);
    dashSkirt.position.set(0, L.dashY - L.dashH * 0.5 - 0.042, L.dashZ - 0.008);
    dashGroup.add(dashSkirt);

    const apron = markNamedPart(makeMesh('dash_front_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 1.18, 0.068, 0.115, 0.012, 2, 2.5)), matTrim));
    apron.position.set(0, L.dashTopY + 0.016, L.dashMaxZ + 0.045);
    apron.rotation.x = 0.34;
    apron.userData.aoOccluder = false;
    dashGroup.add(apron);

    const boltGeo = makeFaceted(makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.012], [0, 0.014]], 6));
    for (const [idx, bx] of [-L.dashW * 0.44, -L.centerW * 0.58, L.centerW * 0.58, L.dashW * 0.44].entries()) {
        const bolt = makeMesh(`dash_bolt_${idx + 1}`, boltGeo, matMetal);
        bolt.position.set(bx, L.dashTopY + 0.004, L.dashMaxZ - 0.025);
        dashGroup.add(bolt);
    }

    const swGeo = makeRoundedBox(0.012, 0.026, 0.012, 0.003, 1, 2.4);
    for (const [idx, sx] of [-0.095, -0.045, 0.045, 0.095].entries()) {
        const sw = makeMesh(`switch_toggle_${idx + 1}`, swGeo, idx % 2 === 0 ? matMetal : matHazard);
        sw.position.set(sx, L.dashTopY + 0.048, L.dashMaxZ + 0.048);
        sw.rotation.x = idx % 2 === 0 ? -0.25 : 0.32;
        dashGroup.add(sw);
    }
    swGeo.dispose();

    const dialGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial * 0.92, 0.018], [0, 0.020]], 12);
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const dial = makeMesh(`dial_knob_${side}`, dialGeo, matMetal);
        dial.position.set(sgn * 0.145, L.dashTopY + 0.036, L.dashMaxZ + 0.052);
        dial.rotation.x = 0.34;
        dashGroup.add(dial);
    }
    dialGeo.dispose();

    const ejectBar = makeMesh('eject_handle_bar', makeRoundedBox(0.072, 0.016, 0.016, 0.005, 1, 2.4), matHazard);
    ejectBar.position.set(0, L.dashTopY + 0.018, L.dashMaxZ + 0.112);
    dashGroup.add(ejectBar);
    makeStrutBetween('eject_strut_l', [-0.028, L.dashTopY + 0.014, L.dashMaxZ + 0.068], [-0.028, L.dashTopY + 0.018, L.dashMaxZ + 0.112], 0.0055, matMetal, { parent: dashGroup, embed: 0.008 });
    makeStrutBetween('eject_strut_r', [0.028, L.dashTopY + 0.014, L.dashMaxZ + 0.068], [0.028, L.dashTopY + 0.018, L.dashMaxZ + 0.112], 0.0055, matMetal, { parent: dashGroup, embed: 0.008 });

    const shelfSidedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.016, 2, 2.45));
    const shelfColNodes = [];
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const shelf = markNamedPart(makeMesh(`side_shelf_${side}`, shelfSidedGeo, matChassis));
        shelf.position.set(sgn * L.shelfX, L.shelfY, L.shelfZ);
        shelf.userData.aoOccluder = false;
        dashGroup.add(shelf);
        shelfColNodes.push(shelf);
        makeStrutBetween(`shelf_brace_${side}`, [sgn * (L.shelfX - 0.02), L.dashY - 0.01, L.dashZ + 0.04], [sgn * L.shelfX, L.shelfY, L.shelfZ + 0.06], 0.014, matMetal, { parent: dashGroup, embed: 0.018 });
    }
    shelfSidedGeo.dispose();

    const mfdPedestal = makeMesh('mfd_center_pedestal', makeRoundedBox(L.centerW * 0.42, 0.105, 0.088, 0.012, 2, 2.5), matTrim);
    mfdPedestal.position.set(0, L.dashTopY + 0.036, L.mfdCenterZ - 0.032);
    dashGroup.add(mfdPedestal);

    const centerHousing = markNamedPart(makeMesh('mfd_center_housing', makeRecessedPanel(L.centerW, L.centerH, L.mfdD, 0.018, 0.018, 0.007), matTrim));
    centerHousing.position.set(0, L.mfdCenterY, L.mfdCenterZ);
    centerHousing.userData.aoOccluder = false;
    dashGroup.add(centerHousing);

    mountSurfaceDecal('mfd_center_screen', centerHousing, matCenterScreen, [L.centerW - 0.042, L.centerH - 0.042], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: dashGroup
    });
    const centerGlass = makeMesh('mfd_center_glass', makeRoundedBox(L.centerW - 0.038, L.centerH - 0.038, 0.004, 0.001, 1, 2.5), matGlass, false);
    centerGlass.position.set(0, L.mfdCenterY, L.mfdCenterZ + L.mfdD * 0.5 - 0.006);
    dashGroup.add(centerGlass);

    const centerLed = makeMesh('mfd_center_status_bar', makeRoundedBox(L.centerW * 0.34, 0.008, 0.008, 0.002, 1, 2.4), matGlow, false);
    centerLed.position.set(0, L.mfdCenterY - L.centerH * 0.5 + 0.009, L.mfdCenterZ + L.mfdD * 0.5 + 0.002);
    dashGroup.add(centerLed);

    const glareShield = markNamedPart(makeMesh('dash_glare_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 1.12, 0.032, 0.105, 0.010, 2, 2.45)), matChassis));
    glareShield.position.set(0, L.mfdCenterY + L.centerH * 0.5 + 0.016, L.mfdCenterZ + 0.010);
    glareShield.userData.aoOccluder = false;
    dashGroup.add(glareShield);
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const brk = makeMesh(`glare_bracket_${side}`, makeRoundedBox(0.022, 0.048, 0.042, 0.005, 1, 2.5), matMetal);
        brk.position.set(sgn * (L.centerW * 0.44), L.mfdCenterY + L.centerH * 0.5 - 0.004, L.mfdCenterZ - 0.008);
        dashGroup.add(brk);
    }

    const rearCore = markNamedPart(makeMesh('rear_core_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 0.68, L.centerH * 0.66, 0.072, 0.014, 2, 2.5)), matChassis));
    rearCore.position.set(0, L.mfdCenterY - 0.012, L.mfdCenterZ - L.mfdD * 0.5 - 0.028);
    dashGroup.add(rearCore);
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const sink = makeMesh(`rear_heatsink_${side}`, makeRoundedBox(0.056, 0.11, 0.032, 0.006, 1, 2.5), matMetal);
        sink.position.set(sgn * (L.centerW * 0.24), L.mfdCenterY - 0.012, L.mfdCenterZ - L.mfdD * 0.5 - 0.062);
        dashGroup.add(sink);
        const cableGeo = makeTaperedTube([
            [sgn * (L.centerW * 0.18), L.mfdCenterY - 0.04, L.mfdCenterZ - 0.068],
            [sgn * (L.centerW * 0.28), L.dashTopY + 0.03, L.dashZ - 0.045],
            [sgn * (L.centerW * 0.22), L.dashY, L.dashZ - 0.055]
        ], [L.rCable, L.rCable * 0.92, L.rCable], 10, 8);
        dashGroup.add(makeMesh(`rear_cable_${side}`, cableGeo, matTrim));
    }

    if (L.screenNum >= 3) {
        const wingGeo = makeRecessedPanel(L.wingW, L.wingH, L.mfdD * 0.92, 0.016, 0.016, 0.006);
        const wingGlassGeo = makeRoundedBox(L.wingW - 0.036, L.wingH - 0.036, 0.004, 0.001, 1, 2.5);
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const innerX = sgn * (L.centerW * 0.5 + 0.016);
            const wx = innerX + sgn * (L.wingW * 0.5 * Math.cos(L.wingYaw));
            const wz = L.mfdCenterZ + L.wingW * 0.5 * Math.sin(L.wingYaw);
            const wGroup = markNamedPart(makeGroup(`mfd_wing_${side}_group`));
            wGroup.position.set(wx, L.mfdCenterY + 0.004, wz);
            wGroup.rotation.y = -sgn * L.wingYaw;
            dashGroup.add(wGroup);

            const wHousing = markNamedPart(makeMesh(`mfd_wing_${side}_housing`, wingGeo, matTrim));
            wHousing.userData.aoOccluder = false;
            wGroup.add(wHousing);

            mountSurfaceDecal(`mfd_wing_${side}_screen`, wHousing, side === 'l' ? matWingScreenL : matWingScreenR, [L.wingW - 0.038, L.wingH - 0.038], {
                face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: wGroup
            });
            const wGlass = makeMesh(`mfd_wing_${side}_glass`, wingGlassGeo, matGlass, false);
            wGlass.position.set(0, 0, L.mfdD * 0.46 - 0.006);
            wGroup.add(wGlass);

            const wBackPlate = makeMesh(`mfd_wing_${side}_backplate`, makeRoundedBox(L.wingW * 0.72, L.wingH * 0.62, 0.024, 0.006, 1, 2.5), matChassis);
            wBackPlate.position.set(0, 0, -L.mfdD * 0.46 - 0.008);
            wGroup.add(wBackPlate);

            makeStrutBetween(`wing_hinge_top_${side}`, [sgn * (L.centerW * 0.46), L.mfdCenterY + 0.055, L.mfdCenterZ - 0.016], [wx - sgn * 0.055, L.mfdCenterY + 0.055, wz - 0.024], 0.012, matMetal, { parent: dashGroup, embed: 0.016 });
            makeStrutBetween(`wing_hinge_bot_${side}`, [sgn * (L.centerW * 0.46), L.mfdCenterY - 0.055, L.mfdCenterZ - 0.016], [wx - sgn * 0.055, L.mfdCenterY - 0.055, wz - 0.024], 0.012, matMetal, { parent: dashGroup, embed: 0.016 });
            makeStrutBetween(`wing_deck_prop_${side}`, [wx, L.dashTopY - 0.01, L.dashZ + 0.03], [wx, L.mfdCenterY - L.wingH * 0.44, wz - 0.02], 0.011, matMetal, { parent: dashGroup, embed: 0.016 });

            if (L.screenNum >= 5) {
                const auxGroup = markNamedPart(makeGroup(`mfd_aux_${side}_group`));
                auxGroup.position.set(wx * 0.94, L.mfdCenterY + L.wingH * 0.5 + L.auxH * 0.5 + 0.024, wz - 0.016);
                auxGroup.rotation.set(L.auxPitch, -sgn * (L.wingYaw * 0.88), 0);
                dashGroup.add(auxGroup);

                const auxHousing = markNamedPart(makeMesh(`mfd_aux_${side}_housing`, makeRecessedPanel(L.auxW, L.auxH, 0.038, 0.012, 0.012, 0.005), matTrim));
                auxHousing.userData.aoOccluder = false;
                auxGroup.add(auxHousing);

                mountSurfaceDecal(`mfd_aux_${side}_screen`, auxHousing, matAuxScreen, [L.auxW - 0.028, L.auxH - 0.028], {
                    face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: auxGroup
                });
                makeStrutBetween(`aux_gantry_${side}`, [wx, L.mfdCenterY + L.wingH * 0.45, wz - 0.015], [wx * 0.94, L.mfdCenterY + L.wingH * 0.5 + 0.035, wz - 0.028], 0.010, matMetal, { parent: dashGroup, embed: 0.016 });
            }
        }
        wingGeo.dispose();
        wingGlassGeo.dispose();
    }

    let hudHost = dashGroup;
    let hudSocketPos = [0, L.mfdCenterY + L.centerH * 0.5 + 0.09, L.mfdCenterZ + 0.02];
    if (L.hasHudCombiner) {
        const hudGroup = markNamedPart(mountPivotAtLocal('hud_group', dashGroup, [0, L.mfdCenterY + L.centerH * 0.5 + 0.036, L.mfdCenterZ + 0.018], {
            role: 'hud_combiner', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 15] }
        }));
        const hudProj = makeMesh('hud_projector_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.032, 0.072, 0.008, 2, 2.5)), matTrim);
        hudProj.position.set(0, 0, 0);
        hudProj.userData.aoOccluder = false;
        hudGroup.add(hudProj);

        const hudLens = makeMesh('hud_projector_lens', makeRoundedBox(0.088, 0.008, 0.034, 0.002, 1, 2.4), matGlow, false);
        hudLens.position.set(0, 0.015, 0.004);
        hudGroup.add(hudLens);

        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            makeStrutBetween(`hud_combiner_strut_${side}`, [sgn * 0.056, 0.006, 0.006], [sgn * 0.068, 0.078, -0.014], 0.0065, matMetal, { parent: hudGroup, embed: 0.014 });
        }

        const combinerGlass = markNamedPart(makeMesh('hud_combiner_glass', makeRoundedBox(0.156, 0.096, 0.005, 0.002, 1, 2.5), matGlass, false));
        combinerGlass.position.set(0, 0.078, -0.012);
        combinerGlass.rotation.x = -0.34;
        combinerGlass.userData.aoOccluder = false;
        hudGroup.add(combinerGlass);

        mountSurfaceDecal('hud_combiner_reticle', combinerGlass, matHudReticle, [0.136, 0.078], {
            face: '+z', surfaceOffset: 0.0045, parent: hudGroup
        });
        hudHost = hudGroup;
        hudSocketPos = [0, 0.082, 0.0];
    }

    const throttleBase = makeMesh('throttle_quadrant_base', bakeConvexEdgeHighlight(makeRoundedBox(0.112, 0.044, 0.145, 0.012, 2, 2.5)), matTrim);
    throttleBase.position.set(-L.shelfX, L.shelfY + L.shelfH * 0.5 + 0.014, L.ctrlZ);
    dashGroup.add(throttleBase);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', dashGroup, [-L.shelfX, L.ctrlY, L.ctrlZ], {
        role: 'throttle_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 32] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-throttleTilt, 0, 0] });
    const throttleArm = makeMesh('throttle_arm', makeRoundedBox(0.024, 0.098, 0.024, 0.006, 1, 2.5), matMetal);
    throttleArm.position.set(0, 0.048, 0);
    const throttleGrip = markNamedPart(makeMesh('throttle_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.036, 0.042, 0.012, 2, 2.4)), matTrim));
    throttleGrip.position.set(0, 0.096, 0.004);
    const throttleLed = makeMesh('throttle_led', makeRoundedBox(0.042, 0.008, 0.010, 0.002, 1, 2.4), matGlow, false);
    throttleLed.position.set(0, 0.113, 0.012);
    leverOffset.add(throttleArm, throttleGrip, throttleLed);

    const stickBootGeo = makeLatheProfile([[0, 0], [L.rBoot, 0], [L.rBoot * 0.84, 0.018], [L.rBoot * 0.62, 0.034], [0, 0.036]], 12);
    const stickBoot = makeMesh('stick_gimbal_boot', stickBootGeo, matTrim);
    stickBoot.position.set(L.shelfX, L.shelfY + L.shelfH * 0.5 - 0.004, L.ctrlZ);
    dashGroup.add(stickBoot);
    stickBootGeo.dispose();

    const steeringPivot = markNamedPart(mountPivotAtLocal('steering_pivot', dashGroup, [L.shelfX, L.ctrlY, L.ctrlZ], {
        role: 'flight_stick', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const stickShaft = makeMesh('stick_shaft', makeRoundedBox(0.026, 0.105, 0.028, 0.009, 2, 2.45), matTrim);
    stickShaft.position.set(0, 0.056, 0);
    const stickHead = markNamedPart(makeMesh('stick_head', bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.044, 0.052, 0.012, 2, 2.4)), matChassis));
    stickHead.position.set(0, 0.112, -0.006);
    const stickTrigger = makeMesh('stick_trigger', makeRoundedBox(0.010, 0.028, 0.018, 0.003, 1, 2.4), matHazard);
    stickTrigger.position.set(0, 0.092, -0.026);
    const stickHat = makeMesh('stick_hat_btn', makeRoundedBox(0.016, 0.014, 0.016, 0.004, 1, 2.4), matGlow, false);
    stickHat.position.set(0, 0.136, 0.006);
    steeringPivot.add(stickShaft, stickHead, stickTrigger, stickHat);

    boltGeo.dispose();

    addSocket('hand_l', leverOffset, [0, 0.098, 0.008], [0, Math.PI, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
    addSocket('hand_r', steeringPivot, [0, 0.082, 0.012], [0, Math.PI, 0], {
        accepts: ['weapon_ranged', 'weapon_melee', 'tool']
    });
    addSocket('hud_anchor', hudHost, hudSocketPos, [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([dashMain, centerHousing, glareShield], { name: 'col_cockpit_console', type: 'box', parentNode: dashGroup, layer: 'cockpit' });
    addAutoCollider(shelfColNodes[0], { name: 'col_shelf_l', type: 'box', parentNode: dashGroup, layer: 'cockpit' });
    addAutoCollider(shelfColNodes[1], { name: 'col_shelf_r', type: 'box', parentNode: dashGroup, layer: 'cockpit' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}